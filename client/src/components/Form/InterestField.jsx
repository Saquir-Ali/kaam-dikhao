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
      onChange([
        ...value,
        { title: "", description: "", icon: "" },
      ]);
    }
  };

  const removeInterest = (index) => {
    const updated = value.filter((_, i) => i !== index);
    onChange(updated);
  };

  return (
    <div className="space-y-3">
      {value.map((item, idx) => (
        <div key={idx} className="border p-3 rounded bg-gray-50 space-y-2">
          <input
            type="text"
            placeholder="Title"
            value={item.title}
            onChange={(e) => handleChange(idx, "title", e.target.value)}
            className="w-full border rounded px-2 py-1"
          />

          {showDescription && (
            <textarea
              placeholder="Description"
              value={item.description}
              onChange={(e) => handleChange(idx, "description", e.target.value)}
              className="w-full border rounded px-2 py-1"
            />
          )}
          {showIcon && (
            <input
              type="text"
              placeholder="Icon (e.g. 🎨) or Icon Name"
              value={item.icon}
              onChange={(e) => handleChange(idx, "icon", e.target.value)}
              className="w-full border rounded px-2 py-1"
            />
          )}
          <button
            type="button"
            onClick={() => removeInterest(idx)}
            className="text-red-500 text-sm hover:underline"
          >
            Remove Interest
          </button>
        </div>
      ))}
      {value.length < max && (
        <button
          type="button"
          onClick={addInterest}
          className="text-blue-600 text-sm hover:underline"
        >
          + Add Interest
        </button>
      )}
    </div>
  );
};
