import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useRazorpayPayment } from "../../hooks/useRazorpayPayment";
import { useFormSubmission } from "../../hooks/useFormSubmission";
import { getCurrentUser } from "../Actions/userAction";
import { DynamicFormFields } from "./Form/DynamicFormFields";




export default function FormSection({ formData, onChange }) {
  const dispatch = useDispatch();
  const [generatedUri, setGeneratedUri] = useState("This is URI");

  const { current: templateData } = useSelector((state) => state.template);
  const user = useSelector((state) => state.user.user);
  const isPurchased = user?.purchasedTemplates?.includes(templateData?.templateId);

  const { handleBuy } = useRazorpayPayment(templateData, user);
  const { handleSubmit } = useFormSubmission();

  useEffect(() => {
    dispatch(getCurrentUser());
  }, []);

  if (!templateData || !templateData.fields) {
    return <div className="w-[30%] p-6 bg-white border-r">Loading form...</div>;
  }

  return (
    <div className="w-[30%] p-6 bg-white shadow-md border-r border-gray-200 h-full overflow-y-auto">
      <h2 className="text-xl font-semibold text-gray-800 mb-6">Edit Portfolio</h2>
      <form
        noValidate
        onSubmit={(e) => {
          e.preventDefault();
          if (isPurchased) {
            handleSubmit(templateData.templateId, formData);
          } else {
            handleBuy();
          }
        }}
        className="space-y-5"
      >
        <DynamicFormFields fields={templateData.fields} formData={formData} onChange={onChange} />
        <button
          type="submit"
          className="w-full px-4 py-2 bg-blue-600 text-white text-sm rounded-md hover:bg-blue-700 transition"
        >
          {isPurchased ? "Generate URI" : ` ₹ ${templateData?.price} - Buy`}
        </button>
      </form>
      {generatedUri && (
        <div className="mt-6 p-4 border border-green-300 rounded-md bg-green-50">
          <p className="text-sm text-green-800 font-medium mb-1">Your Portfolio Link:</p>
          <a
            href={generatedUri}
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
