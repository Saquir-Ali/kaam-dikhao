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
    <div className="space-y-6">
           {" "}
      {value.map((entry, idx) => (
        <div
          key={idx}
          className="bg-white border border-gray-300 rounded-lg shadow-sm p-5 space-y-4"
        >
                   {" "}
          <input
            type="text"
            placeholder="Title"
            value={entry.title}
            onChange={(e) => handleChange(idx, "title", e.target.value)}
            className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500"
          />
                   {" "}
          <textarea
            placeholder="Description (optional)"
            value={entry.description}
            onChange={(e) => handleChange(idx, "description", e.target.value)}
            rows={3}
            className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm resize-y focus:ring-2 focus:ring-blue-500"
          />
                   {" "}
          <input
            type="text"
            placeholder="Year"
            value={entry.year}
            onChange={(e) => handleChange(idx, "year", e.target.value)}
            className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500"
          />
                   {" "}
          <div className="flex justify-end">
                       {" "}
            <button
              type="button"
              onClick={() => removeJourney(idx)}
              className="text-red-500 text-sm hover:underline"
            >
                            ✖ Remove Entry            {" "}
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
          onClick={addJourney}
          className="px-4 py-2 text-sm text-blue-700 bg-blue-100 hover:bg-blue-200 rounded transition"
        >
                    + Add Journey        {" "}
        </button>
      )}
           {" "}
      {value.length >= max && (
        <p className="text-xs text-gray-500">
                    You’ve reached the maximum of {max} journey entries.        {" "}
        </p>
      )}
         {" "}
    </div>
  );
};
