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
           {" "}
      {value.map((stat, idx) => (
        <div
          key={idx}
          className="space-y-3 border p-4 rounded bg-gray-50 shadow-sm"
        >
                   {" "}
          <input
            type="text"
            placeholder="Stat Title (e.g., Projects Completed)"
            value={stat.title}
            onChange={(e) => handleChange(idx, "title", e.target.value)}
            className="w-full border rounded px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500"
          />
                   {" "}
          <input
            type="text"
            placeholder="Icon (e.g., 💼 or icon name)"
            value={stat.icon}
            onChange={(e) => handleChange(idx, "icon", e.target.value)}
            className="w-full border rounded px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500"
          />
                   {" "}
          <textarea
            placeholder="Short Description"
            value={stat.description}
            onChange={(e) => handleChange(idx, "description", e.target.value)}
            className="w-full border rounded px-3 py-2 text-sm resize-none focus:ring-2 focus:ring-blue-500"
          />
                   {" "}
          <div className="text-right">
                       {" "}
            <button
              type="button"
              onClick={() => removeStat(idx)}
              className="text-red-500 text-sm hover:underline"
            >
                            Remove Stat            {" "}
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
          onClick={addStat}
          className="px-4 py-2 bg-blue-600 text-white rounded text-sm hover:bg-blue-700 transition"
        >
                    + Add Stat        {" "}
        </button>
      )}
           {" "}
      {value.length >= max && (
        <p className="text-xs text-gray-500">
                    Maximum of {max} stats reached.        {" "}
        </p>
      )}
         {" "}
    </div>
  );
};
