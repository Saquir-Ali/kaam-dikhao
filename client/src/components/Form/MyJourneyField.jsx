import React from "react";

export const MyJourneyField = ({ value, onChange, max = 6 }) => {
  const handleChange = (index, key, val) => {
    const updated = [...value];
    updated[index] = { ...updated[index], [key]: val };
    onChange(updated);
  };

  const addJourney = () => {
    if (value.length < max) {
      onChange([...value, { title: "", description: "", year: "" }]);
    }
  };

  const removeJourney = (index) => {
    const updated = value.filter((_, i) => i !== index);
    onChange(updated);
  };

  return (
    <div className="space-y-3">
      {value.map((entry, idx) => (
        <div key={idx} className="border p-3 rounded bg-gray-50 space-y-2">
          <input
            type="text"
            placeholder="Title"
            value={entry.title}
            onChange={(e) => handleChange(idx, "title", e.target.value)}
            className="w-full border rounded px-2 py-1"
          />
          <textarea
            placeholder="Description (optional)"
            value={entry.description}
            onChange={(e) => handleChange(idx, "description", e.target.value)}
            className="w-full border rounded px-2 py-1"
          />
          <input
            type="text"
            placeholder="Year"
            value={entry.year}
            onChange={(e) => handleChange(idx, "year", e.target.value)}
            className="w-full border rounded px-2 py-1"
          />
          <button
            type="button"
            onClick={() => removeJourney(idx)}
            className="text-red-500 text-sm hover:underline"
          >
            Remove Entry
          </button>
        </div>
      ))}
      {value.length < max && (
        <button
          type="button"
          onClick={addJourney}
          className="text-blue-600 text-sm hover:underline"
        >
          + Add Journey
        </button>
      )}
    </div>
  );
};
