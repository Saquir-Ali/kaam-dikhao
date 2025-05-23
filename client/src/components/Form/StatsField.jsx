import React from "react";

export const StatsField = ({ value, onChange, max = 6 }) => {
  const handleChange = (index, key, val) => {
    const updated = [...value];
    updated[index] = { ...updated[index], [key]: val };
    onChange(updated);
  };

  const addStat = () => {
    if (value.length < max) {
      onChange([...value, { icon: "", title: "", description: "" }]);
    }
  };

  const removeStat = (index) => {
    const updated = value.filter((_, i) => i !== index);
    onChange(updated);
  };

  return (
    <div className="space-y-4">
      {value.map((stat, idx) => (
        <div key={idx} className="border p-3 rounded bg-gray-50 space-y-2">
          <input
            type="text"
            placeholder="Title"
            value={stat.title}
            onChange={(e) => handleChange(idx, "title", e.target.value)}
            className="w-full border rounded px-2 py-1"
          />
          <input
            type="text"
            placeholder="Icon (name or emoji)"
            value={stat.icon}
            onChange={(e) => handleChange(idx, "icon", e.target.value)}
            className="w-full border rounded px-2 py-1"
          />
          <textarea
            placeholder="Description"
            value={stat.description}
            onChange={(e) => handleChange(idx, "description", e.target.value)}
            className="w-full border rounded px-2 py-1"
          />
          <button
            type="button"
            onClick={() => removeStat(idx)}
            className="text-red-500 text-sm hover:underline"
          >
            Remove Stat
          </button>
        </div>
      ))}

      {value.length < max && (
        <button
          type="button"
          onClick={addStat}
          className="text-blue-600 text-sm hover:underline"
        >
          + Add Stat
        </button>
      )}
    </div>
  );
};
