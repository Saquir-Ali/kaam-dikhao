import React from "react";

export const EducationField = ({ value, onChange, max = 3 }) => {
  const handleChange = (index, key, val) => {
    const updated = [...value];
    updated[index] = { ...updated[index], [key]: val };
    onChange(updated);
  };

  const addEducation = () => {
    if (value.length < max) {
      onChange([
        ...value,
        { institution: "", degree: "", period: "", highlights: [] },
      ]);
    }
  };

  const removeEducation = (index) => {
    const updated = value.filter((_, i) => i !== index);
    onChange(updated);
  };

  const handleHighlightChange = (index, val) => {
    const updated = [...value];
    updated[index].newHighlight = val;
    onChange(updated);
  };

  const addHighlight = (index) => {
    const updated = [...value];
    const highlight = updated[index].newHighlight?.trim();
    if (highlight) {
      updated[index].highlights.push(highlight);
    }
    updated[index].newHighlight = "";
    onChange(updated);
  };

  const removeHighlight = (eduIndex, hlIndex) => {
    const updated = [...value];
    updated[eduIndex].highlights.splice(hlIndex, 1);
    onChange(updated);
  };

  return (
    <div className="space-y-6">
           {" "}
      {value.map((edu, idx) => (
        <div
          key={idx}
          className="space-y-4 border border-gray-300 p-5 rounded-lg shadow-sm bg-white"
        >
                   {" "}
          <div className="grid gap-3 md:grid-cols-2">
                       {" "}
            <input
              type="text"
              placeholder="Institution"
              value={edu.institution}
              onChange={(e) => handleChange(idx, "institution", e.target.value)}
              className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500"
            />
                       {" "}
            <input
              type="text"
              placeholder="Degree"
              value={edu.degree}
              onChange={(e) => handleChange(idx, "degree", e.target.value)}
              className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500"
            />
                       {" "}
            <input
              type="text"
              placeholder="Period"
              value={edu.period}
              onChange={(e) => handleChange(idx, "period", e.target.value)}
              className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm md:col-span-2 focus:ring-2 focus:ring-blue-500"
            />
                     {" "}
          </div>
                   {" "}
          <div>
                       {" "}
            <label className="block text-sm font-medium text-gray-700 mb-1">
                            Highlights            {" "}
            </label>
                       {" "}
            <div className="flex gap-2">
                           {" "}
              <input
                type="text"
                value={edu.newHighlight || ""}
                onChange={(e) => handleHighlightChange(idx, e.target.value)}
                className="flex-1 rounded-md border border-gray-300 px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500"
                placeholder="Add highlight"
              />
                           {" "}
              <button
                type="button"
                onClick={() => addHighlight(idx)}
                className="px-4 py-1.5 text-sm text-white bg-blue-600 hover:bg-blue-700 rounded-md transition"
              >
                                + Add              {" "}
              </button>
                         {" "}
            </div>
                       {" "}
            <ul className="mt-3 list-disc ml-5 space-y-1 text-sm text-gray-700">
                           {" "}
              {(edu.highlights || []).map((h, hIdx) => (
                <li key={hIdx} className="flex justify-between items-start">
                                    <span>{h}</span>                 {" "}
                  <button
                    type="button"
                    onClick={() => removeHighlight(idx, hIdx)}
                    className="text-red-500 hover:underline text-xs"
                  >
                                        Remove                  {" "}
                  </button>
                                 {" "}
                </li>
              ))}
                         {" "}
            </ul>
                     {" "}
          </div>
                   {" "}
          <div className="flex justify-end">
                       {" "}
            <button
              type="button"
              onClick={() => removeEducation(idx)}
              className="text-sm text-red-500 hover:underline"
            >
                            ✖ Remove Education            {" "}
            </button>
                     {" "}
          </div>
                 {" "}
        </div>
      ))}
           {" "}
      {value.length < max && (
        <div>
                   {" "}
          <button
            type="button"
            onClick={addEducation}
            className="px-4 py-2 bg-blue-100 text-blue-700 rounded hover:bg-blue-200 text-sm transition"
          >
                        + Add Education          {" "}
          </button>
                 {" "}
        </div>
      )}
         {" "}
    </div>
  );
};
