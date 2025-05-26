import React from "react";

export const AboutField = ({ value = [], max = 5, onChange }) => {
  const handleChange = (index, newValue) => {
    const updated = [...value];
    updated[index] = newValue;
    onChange(updated);
  };

  const handleAdd = () => {
    if (value.length >= max) return;
    onChange([...value, ""]);
  };

  const handleRemove = (index) => {
    const updated = value.filter((_, i) => i !== index);
    onChange(updated);
  };

  return (
    <div className="space-y-3">
      {value.map((line, index) => (
        <div key={index} className="flex items-center gap-2">
          <input
            type="text"
            className="flex-1 rounded-md border border-gray-300 px-3 py-2 text-sm shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder={`Line ${index + 1}`}
            value={line}
            onChange={(e) => handleChange(index, e.target.value)}
          />
          <button
            type="button"
            onClick={() => handleRemove(index)}
            className="text-red-500 hover:text-red-700 text-sm"
            title="Remove line"
          >
            ✕
          </button>
        </div>
      ))}

      {value.length < max && (
        <button
          type="button"
          onClick={handleAdd}
          className="text-blue-600 hover:underline text-sm mt-2"
        >
          + Add About Line
        </button>
      )}
    </div>
  );
};
