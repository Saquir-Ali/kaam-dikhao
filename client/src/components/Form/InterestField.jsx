import React from "react";

export const InterestField = ({
  value,
  onChange,
  max = 5,
  showDescription = false,
  showIcon = false,
}) => {
  const handleChange = (index, key, val) => {
    const updated = [...value];
    updated[index] = { ...updated[index], [key]: val };
    onChange(updated);
  };

  const addInterest = () => {
    if (value.length < max) {
      onChange([...value, { title: "", description: "", icon: "" }]);
    }
  };

  const removeInterest = (index) => {
    const updated = value.filter((_, i) => i !== index);
    onChange(updated);
  };

  return (
    <div className="space-y-6">
           {" "}
      {value.map((item, idx) => (
        <div
          key={idx}
          className="border border-gray-300 rounded-lg p-5 bg-white shadow-sm space-y-4"
        >
                   {" "}
          <input
            type="text"
            placeholder="Interest Title"
            value={item.title}
            onChange={(e) => handleChange(idx, "title", e.target.value)}
            className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500"
          />
                   {" "}
          {showDescription && (
            <textarea
              placeholder="Brief Description"
              value={item.description}
              onChange={(e) => handleChange(idx, "description", e.target.value)}
              rows={3}
              className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm resize-y focus:ring-2 focus:ring-blue-500"
            />
          )}
                   {" "}
          {showIcon && (
            <input
              type="text"
              placeholder="Icon (e.g., 🎨) or Icon Name"
              value={item.icon}
              onChange={(e) => handleChange(idx, "icon", e.target.value)}
              className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500"
            />
          )}
                   {" "}
          <div className="flex justify-end">
                       {" "}
            <button
              type="button"
              onClick={() => removeInterest(idx)}
              className="text-red-500 text-sm hover:underline"
            >
                            ✖ Remove Interest            {" "}
            </button>
                     {" "}
          </div>
                 {" "}
        </div>
      ))}
           {" "}
      {value.length < max && (
        <button
          type="button"
          onClick={addInterest}
          className="px-4 py-2 text-sm text-blue-700 bg-blue-100 hover:bg-blue-200 rounded transition"
        >
                    + Add Interest        {" "}
        </button>
      )}
           {" "}
      {value.length >= max && (
        <p className="text-xs text-gray-500">
                    You’ve reached the maximum of {max} interests.        {" "}
        </p>
      )}
         {" "}
    </div>
  );
};
