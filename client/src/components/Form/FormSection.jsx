import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useRazorpayPayment } from "../../../hooks/useRazorpayPayment";
import { useFormSubmission } from "../../../hooks/useFormSubmission";
import { getCurrentUser } from "../../../features/user/userAction";
import { getUserSubmissions } from "../../../features/submission/submissionActions";
import { DynamicFormFields } from "./DynamicFormFields";
import { useGeneratedUri } from "../../../hooks/useGeneratedUri";
import { parseSubmissionFieldValues } from "../../../utils/parseFieldValues.js";
import { PricingModal } from "../Common/PricingModal";
import { toast } from "react-toastify";

export default function FormSection({ formData, onChange }) {
  const [copied, setCopied] = useState(false);
  const dispatch = useDispatch();
  const { user, template, submission } = useSelector((state) => ({
    user: state.user.user,
    template: state.template.current,
    submission: state.submission
  }));

  const { userSubmissions, loading } = submission;
  const isPurchased = user?.purchasedTemplates?.includes(template?.templateId);
  const { handleBuy } = useRazorpayPayment();
  const { handleSubmit } = useFormSubmission();

  const [showPricing, setShowPricing] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState(null);

  const userSubmittedValues = parseSubmissionFieldValues(userSubmissions, template?.templateId);
  const { generatedUri, setGeneratedUri } = useGeneratedUri(template?.templateId, userSubmissions, loading);
  useEffect(() => {
    dispatch(getCurrentUser());
    dispatch(getUserSubmissions());
  }, [dispatch]);

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    if (!template) {
      toast.error('Something went wrong. Please try again.');
      return;
    }

    if (!user) {
      toast.error('Please login first.');
      return;
    }
    const submissionData = {
      ...formData,
      planDuration: selectedPlan?.duration || 1,
      planPrice: selectedPlan?.price || template.price
    };

    if (isPurchased) {
      const uri = await handleSubmit(template.templateId, submissionData);
      if (uri) setGeneratedUri(uri);
    } else {
      if (!selectedPlan) {
        setShowPricing(true);
        return;
      }
      const result = await handleBuy(
        { ...template, price: selectedPlan.price },
        user,
        selectedPlan.duration
      );
      if (result?.success) {
        const uri = await handleSubmit(template.templateId, submissionData);
        if (uri) setGeneratedUri(uri);
      } else {
        console.error("Payment failed:", result?.message);
      }
    }
  };
  const handlePlanSelect = (plan) => {
    setSelectedPlan(plan);
    setShowPricing(false);
    // Automatically trigger form submission after plan selection
    document.querySelector("form")?.requestSubmit();
  };

  if (!template || !template.fields) {
    return <div className="w-[30%] p-6 bg-white border-r">Loading form...</div>;
  }

  return (
    <div className="p-6 bg-white shadow-md border-r border-gray-200 h-full overflow-y-auto">
      <h2 className="text-xl font-semibold text-gray-800 mb-6">Edit Portfolio</h2>

      {showPricing && (
        <PricingModal
          template={template}
          onClose={() => setShowPricing(false)}
          onSelectPlan={handlePlanSelect}
        />
      )}

      <form noValidate onSubmit={handleFormSubmit} className="space-y-5">
        <DynamicFormFields
          fields={template.fields}
          formData={{ ...userSubmittedValues, ...formData }}
          onChange={onChange}
        />
        <button
          type="submit"
          className="w-full px-4 py-2 bg-blue-600 text-white text-sm rounded-md hover:bg-blue-700 transition"
        >
          {generatedUri
            ? "Update Portfolio"
            : isPurchased
              ? "Generate URI"
              : selectedPlan
                ? selectedPlan.price === 0
                  ? "Activate for Free"
                  : `Pay ₹${selectedPlan.price}`
                : template?.price === 0
                  ? "Activate for Free"
                  : `₹ ${template?.price} - Buy`}
        </button>
      </form>

      {generatedUri && (
        <div className="mt-6 p-4 border border-green-300 rounded-lg bg-green-50">
          <p className="text-sm text-green-800 font-semibold mb-2">Your Portfolio Link:</p>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={`portfolio/${generatedUri}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-700 font-mono text-sm hover:underline break-all"
            >
              {`https://nextlyaerin-frontend.onrender.com/portfolio/${generatedUri}`}
            </a>

            <button
              type="button"
              onClick={() => {
                navigator.clipboard.writeText(`https://nextlyaerin-frontend.onrender.com/portfolio/${generatedUri}`);
                setCopied(true);
                setTimeout(() => setCopied(false), 2000);
              }}
              className="px-3 py-1 text-sm bg-blue-100 text-blue-700 border border-blue-300 rounded-md hover:bg-blue-200 transition duration-150"
            >
              📋 Copy
            </button>

            {copied && (
              <span className="text-sm text-green-600 font-medium animate-pulse">
                Copied to clipboard!
              </span>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
