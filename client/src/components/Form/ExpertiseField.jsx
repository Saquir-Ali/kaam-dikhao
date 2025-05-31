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
      onChange([
        ...value,
        { name: "", description: "", icon: "" },
      ]);
    }
  };

  const removeExpertise = (index) => {
    const updated = value.filter((_, i) => i !== index);
    onChange(updated);
  };

  return (
    <div className="space-y-3">
      {value.map((exp, idx) => (
        <div key={idx} className="border p-3 rounded bg-gray-50 space-y-2">
          <input
            type="text"
            placeholder="Expertise Name"
            value={exp.name}
            onChange={(e) => handleChange(idx, "name", e.target.value)}
            className="w-full border rounded px-2 py-1"
          />
          <textarea
            placeholder="Description"
            value={exp.description}
            onChange={(e) => handleChange(idx, "description", e.target.value)}
            className="w-full border rounded px-2 py-1"
          />
          {showIcon && (
            <input
              type="text"
              placeholder="Icon (e.g. 💡) or Icon Name"
              value={exp.icon}
              onChange={(e) => handleChange(idx, "icon", e.target.value)}
              className="w-full border rounded px-2 py-1"
            />
          )}
          <button
            type="button"
            onClick={() => removeExpertise(idx)}
            className="text-red-500 text-sm hover:underline"
          >
            Remove Expertise
          </button>
        </div>
      ))}
      {value.length < max && (
        <button
          type="button"
          onClick={addExpertise}
          className="text-blue-600 text-sm hover:underline"
        >
          + Add Expertise
        </button>
      )}
    </div>
  );
};
