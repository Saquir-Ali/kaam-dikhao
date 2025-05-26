import React from "react";

export const EducationField = ({ value, onChange, max = 3 }) => {
  const handleChange = (index, key, val) => {
    const updated = [...value];
    updated[index] = { ...updated[index], [key]: val };
    onChange(updated);
  };

  const addEducation = () => {
    if (value.length < max) {
      onChange([...value, { institution: "", degree: "", period: "", highlights: [] }]);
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
    <div className="space-y-3">
      {value.map((edu, idx) => (
        <div key={idx} className="space-y-2 border p-3 rounded bg-gray-50">
          <input
            type="text"
            placeholder="Institution"
            value={edu.institution}
            onChange={(e) => handleChange(idx, "institution", e.target.value)}
            className="w-full border rounded px-2 py-1"
          />
          <input
            type="text"
            placeholder="Degree"
            value={edu.degree}
            onChange={(e) => handleChange(idx, "degree", e.target.value)}
            className="w-full border rounded px-2 py-1"
          />
          <input
            type="text"
            placeholder="Period"
            value={edu.period}
            onChange={(e) => handleChange(idx, "period", e.target.value)}
            className="w-full border rounded px-2 py-1"
          />

          <label className="text-sm font-medium">Highlights</label>
          <div className="flex gap-2">
            <input
              type="text"
              value={edu.newHighlight || ""}
              onChange={(e) => handleHighlightChange(idx, e.target.value)}
              className="flex-1 border rounded px-2 py-1"
              placeholder="Add highlight"
            />
            <button
              type="button"
              onClick={() => addHighlight(idx)}
              className="text-blue-600 text-sm hover:underline"
            >
              + Add
            </button>
          </div>

          <ul className="list-disc ml-5 space-y-1">
            {(edu.highlights || []).map((h, hIdx) => (
              <li key={hIdx} className="flex justify-between">
                <span>{h}</span>
                <button
                  type="button"
                  onClick={() => removeHighlight(idx, hIdx)}
                  className="text-red-500 text-sm hover:underline"
                >
                  Remove
                </button>
              </li>
            ))}
          </ul>

          <button
            type="button"
            onClick={() => removeEducation(idx)}
            className="text-red-500 text-sm hover:underline"
          >
            Remove Education
          </button>
        </div>
      ))}
      {value.length < max && (
        <button
          type="button"
          onClick={addEducation}
          className="text-blue-600 text-sm hover:underline"
        >
          + Add Education
        </button>
      )}
    </div>
  );
};

