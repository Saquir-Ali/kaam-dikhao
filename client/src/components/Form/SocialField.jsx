import React from "react";

export const SocialField = ({
  socialData,
  onChange,
  availableOptions = [], }) => {
  const handleChange = (key, value) => {
    onChange({
      ...socialData,
      [key]: value,
    });
  };
console.log( "socialData", socialData)
  const removeField = (keyToRemove) => {
    const updated = { ...socialData };
    delete updated[keyToRemove];
    onChange(updated);
  };

  const addAllFields = () => {
    const updated = { ...socialData };
    availableOptions.forEach((key) => {
      if (!updated.hasOwnProperty(key)) {
        updated[key] = "";
      }
    });
    onChange(updated);
  };

  const missingFields = availableOptions.filter((opt) => !socialData.hasOwnProperty(opt));

  return (
    <div className="space-y-3">
      {Object.entries(socialData).map(([key, value]) => (
        <div key={key} className="space-y-1">
          <label className="text-sm font-medium text-gray-600 capitalize">
            {key}
          </label>
          <input
            type="text"
            placeholder={`Enter ${key} URL`}
            value={value}
            onChange={(e) => handleChange(key, e.target.value)}
            className="w-full border rounded px-2 py-1"
          />
          <button
            type="button"
            onClick={() => removeField(key)}
            className="text-red-500 text-xs hover:underline"
          >
            Remove {key}
          </button>
        </div>
      ))}

      {missingFields.length > 0 && (
        <button
          type="button"
          onClick={addAllFields}
          className="text-blue-600 text-sm hover:underline mt-2"
        >
          + Add Social Links
        </button>
      )}
    </div>
  );
};
