import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useRazorpayPayment } from "../../../hooks/useRazorpayPayment";
import { useFormSubmission } from "../../../hooks/useFormSubmission";
import { getCurrentUser } from "../../../features/user/userAction";
import { DynamicFormFields } from "./DynamicFormFields";
import { getUserSubmissions } from "../../../features/submission/submissionActions";
import { useGeneratedUri } from "../../../hooks/useGeneratedUri";
import { parseSubmissionFieldValues } from "../../../utils/parseFieldValues.js";

export default function FormSection({ formData, onChange }) {
  const dispatch = useDispatch(); 
  // Directly access necessary parts from the Redux state
  const { user, template, submission } = useSelector((state) => ({
    user: state.user.user,
    template: state.template.current,
    submission: state.submission
  }));
  const { userSubmissions, loading } = submission;
  const isPurchased = user?.purchasedTemplates?.includes(template?.templateId);
  const { handleBuy } = useRazorpayPayment(template, user);
  const { handleSubmit } = useFormSubmission();
  const userSubmittedValues = parseSubmissionFieldValues(userSubmissions, template?.templateId);
  // Fetch current user and user submissions on mount
  useEffect(() => {
    dispatch(getCurrentUser());
    dispatch(getUserSubmissions());
  }, [dispatch]);

  // Use the custom hook to manage generated URI
  const { generatedUri, setGeneratedUri } = useGeneratedUri(template?.templateId, userSubmissions, loading);

  // Handle form submission
  const handleFormSubmit = async (e) => {
    e.preventDefault();
    if (isPurchased) {
      const uri = await handleSubmit(template.templateId, formData);
      if (uri) {
        setGeneratedUri(uri); // Immediately update the URI in state
      }
    } else {
      handleBuy();
    }
  };

  // Early return if template data is not available
  if (!template || !template.fields) {
    return <div className="w-[30%] p-6 bg-white border-r">Loading form...</div>;
  }
  return (
    <div className="p-6 bg-white shadow-md border-r border-gray-200 h-full overflow-y-auto">
      <h2 className="text-xl font-semibold text-gray-800 mb-6">Edit Portfolio</h2>
      <form noValidate onSubmit={handleFormSubmit} className="space-y-5">
        <DynamicFormFields fields={template.fields} formData={{...userSubmittedValues, ...formData}} onChange={onChange}/>
        <button
          type="submit"
          className="w-full px-4 py-2 bg-blue-600 text-white text-sm rounded-md hover:bg-blue-700 transition"
        >
          {generatedUri
            ? "Update Portfolio" // If generatedUri is present, show "Update Portfolio"
            : isPurchased
              ? "Generate URI" // If purchased but URI isn't available, show "Generate URI"
              : ` ₹ ${template?.price} - Buy`}  {/* Price if not purchased */}
        </button>
      </form>

      {generatedUri && (
        <div className="mt-6 p-4 border border-green-300 rounded-md bg-green-50">
          <p className="text-sm text-green-800 font-medium mb-1">Your Portfolio Link:</p>
          <a
            href={`portfolio/${generatedUri}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-600 hover:underline break-words"
          >
            {generatedUri}
          </a>
        </div>
      )}
    </div>
  );
}
