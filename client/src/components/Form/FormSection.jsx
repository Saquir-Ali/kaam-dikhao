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
    submission: state.submission,
  }));

  const { userSubmissions, loading } = submission;
  const isPurchased = user?.purchasedTemplates?.includes(template?.templateId);
  const { handleBuy } = useRazorpayPayment();
  const { handleSubmit } = useFormSubmission();

  const [showPricing, setShowPricing] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState(null);

  const userSubmittedValues = parseSubmissionFieldValues(
    userSubmissions,
    template?.templateId
  );
  const { generatedUri, setGeneratedUri } = useGeneratedUri(
    template?.templateId,
    userSubmissions,
    loading
  );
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
      planPrice: selectedPlan?.price || template.price,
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
    <div className="p-4 bg-white shadow-md border-r border-gray-200 h-full overflow-y-auto">
      <h2 className="text-2xl font-bold text-gray-900">
        Customize Your Portfolio
      </h2>
      <p className="text-sm text-gray-500 p-2">
        Fill out the form to generate your live link
      </p>

      {showPricing && (
        <PricingModal
          template={template}
          onClose={() => setShowPricing(false)}
          onSelectPlan={handlePlanSelect}
        />
      )}

      <form
        noValidate
        onSubmit={handleFormSubmit}
        className="space-y-6 bg-gray-50 rounded-xl p-5 border border-gray-200 shadow-sm"
      >
        <DynamicFormFields
          fields={template.fields}
          formData={{ ...userSubmittedValues, ...formData }}
          onChange={onChange}
        />
        <button
          type="submit"
          className="w-full py-2 rounded-md bg-cyan-600 hover:bg-cyan-700 text-white font-semibold transition duration-150"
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
        <div className="mt-6 p-4 border border-cyan-300 rounded-md bg-cyan-50">
          <p className="text-sm text-cyan-800 font-semibold mb-1">
            Your Portfolio Link:
          </p>

          <div className="flex flex-wrap items-center gap-2">
            <a
              href={`portfolio/${generatedUri}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-700 font-mono text-sm underline break-all"
            >
              {`https://nextlyaerin-frontend.onrender.com/portfolio/${generatedUri}`}
            </a>

            <button
              type="button"
              onClick={() => {
                navigator.clipboard.writeText(
                  `https://nextlyaerin-frontend.onrender.com/portfolio/${generatedUri}`
                );
                setCopied(true);
                setTimeout(() => setCopied(false), 2000);
              }}
              className="px-3 py-1 text-xs bg-blue-100 text-blue-700 border border-blue-300 rounded hover:bg-blue-200 transition"
            >
              📋 Copy
            </button>

            {copied && (
              <span className="text-xs text-green-600 font-medium animate-pulse">
                Copied!
              </span>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
