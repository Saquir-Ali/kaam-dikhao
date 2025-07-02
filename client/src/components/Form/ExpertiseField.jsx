import React from "react";

export const ExpertiseField = ({
  value,
  onChange,
  max = 5,
  showIcon = false,
}) => {
  const handleChange = (index, key, val) => {
    const updated = [...value];
    updated[index] = { ...updated[index], [key]: val };
    onChange(updated);
  };

  const addExpertise = () => {
    if (value.length < max) {
      onChange([...value, { name: "", description: "", icon: "" }]);
    }
  };

  const removeExpertise = (index) => {
    const updated = value.filter((_, i) => i !== index);
    onChange(updated);
  };

  return (
    <div className="space-y-6">
           {" "}
      {value.map((exp, idx) => (
        <div
          key={idx}
          className="border border-gray-300 rounded-lg p-5 bg-white shadow-sm space-y-4"
        >
                   {" "}
          <input
            type="text"
            placeholder="Expertise Title"
            value={exp.name}
            onChange={(e) => handleChange(idx, "name", e.target.value)}
            className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500"
          />
                   {" "}
          <textarea
            placeholder="Short Description"
            rows={3}
            value={exp.description}
            onChange={(e) => handleChange(idx, "description", e.target.value)}
            className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm resize-y focus:ring-2 focus:ring-blue-500"
          />
                   {" "}
          {showIcon && (
            <input
              type="text"
              placeholder="Icon (e.g., 💡 or icon name)"
              value={exp.icon}
              onChange={(e) => handleChange(idx, "icon", e.target.value)}
              className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500"
            />
          )}
                   {" "}
          <div className="flex justify-end">
                       {" "}
            <button
              type="button"
              onClick={() => removeExpertise(idx)}
              className="text-red-500 text-sm hover:underline"
            >
                            ✖ Remove Expertise            {" "}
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
          onClick={addExpertise}
          className="px-4 py-2 text-sm text-blue-700 bg-blue-100 hover:bg-blue-200 rounded transition"
        >
                    + Add Expertise        {" "}
        </button>
      )}
           {" "}
      {value.length >= max && (
        <p className="text-xs text-gray-500">
                    Maximum of {max} expertise entries reached.        {" "}
        </p>
      )}
         {" "}
    </div>
  );
};
