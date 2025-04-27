import { useDispatch, useSelector } from "react-redux";
import { submitForm } from "../Actions/formsActions";
import { toast } from "react-toastify";
import { useEffect } from "react";
import { getCurrentUser } from "../Actions/userAction";
export default function FormSection({ formData, onChange }) {
  const dispatch = useDispatch();
  const { data: templateData } = useSelector((state) => state.template);
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (templateData?._id) {
      const resultAction = await dispatch(submitForm({ templateId: templateData._id, formData }));
      if (submitForm.rejected.match(resultAction)) {
        const errorMsg = resultAction.payload?.message;
        toast.error(errorMsg);
      } else {
        const successMsg = resultAction.payload?.message;
        toast.success(successMsg);
      }
    }
  };

  useEffect(() => {
    dispatch(getCurrentUser());
  }, []);

  const user = useSelector((state) => state.user.user);
  const isPurchased = user?.purchasedTemplates?.includes(templateData?._id);

  const fields = templateData?.fields || [];
  const renderField = (field, index) => {
    const baseInputStyles =
      "mt-1 w-full rounded-md border border-gray-300 px-3 py-2 text-sm shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500";
    const handleInputChange = (e) => {
      const { name, value, files, type } = e.target;

      if (type === "file") {
        const selected = field.type === "imageList" ? Array.from(files) : files[0];
        onChange(name, selected);
      } else {
        onChange(name, value);
      }
    };

    switch (field.type) {
      case "text":
      case "url":
        return (
          <input
            key={index}
            type={field.type}
            name={field.name}
            required={field.required}
            placeholder={field.label}
            value={formData[field.name] || ""}
            onChange={handleInputChange}
            className={baseInputStyles}
          />
        );
      case "textarea":
        return (
          <textarea
            key={index}
            name={field.name}
            placeholder={field.label}
            rows="4"
            value={formData[field.name] || ""}
            onChange={handleInputChange}
            className={baseInputStyles}
          />
        );
      case "image":
      case "imageList":
        return (
          <input
            key={index}
            type="file"
            accept="image/*"
            name={field.name}
            multiple={field.type === "imageList"}
            onChange={handleInputChange}
            className="mt-1 w-full text-sm"
          />
        );
      default:
        return null;
    }
  };

  if (!templateData || !templateData.fields) {
    return <div className="w-[30%] p-6 bg-white border-r">Loading form...</div>;
  }

  return (
    <div className="w-[30%] p-6 bg-white shadow-md border-r border-gray-200 h-full overflow-y-auto">
      <h2 className="text-xl font-semibold text-gray-800 mb-6">Edit Portfolio</h2>
      <form onSubmit={handleSubmit} className="space-y-5">
        {fields.map((field, index) => (
          <div key={index}>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              {field.label}
              {field.required && <span className="text-red-500 ml-1">*</span>}
            </label>
            {renderField(field, index)}
          </div>
        ))}
        <button
          type="submit"
          className="w-full px-4 py-2 bg-blue-600 text-white text-sm rounded-md hover:bg-blue-700 transition"
        >
          {isPurchased  ? "Generate URI" :` ₹ ${templateData?.price} - Buy` }
        </button>
      </form>
    </div>
  );
}
