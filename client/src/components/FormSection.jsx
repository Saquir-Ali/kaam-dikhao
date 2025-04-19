import { useSelector } from "react-redux";

export default function FormSection({ formData, onChange }) {

  const { data: templateData } = useSelector((state) => state.template);
  if (!templateData || !templateData.fields) {
    return <div className="w-[30%] p-6 bg-white border-r">Loading form...</div>;
  }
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

  return (
    <div className="w-[30%] p-6 bg-white shadow-md border-r border-gray-200 h-full overflow-y-auto">
      <h2 className="text-xl font-semibold text-gray-800 mb-6">Edit Portfolio</h2>
      <form className="space-y-5">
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
          Generate URI
        </button>
      </form>
    </div>
  );
}
