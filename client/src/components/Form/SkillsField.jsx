// Used in Dynamic Form 

import React from "react";

export const SkillField = ({ value = [], onChange, max = 10, showLevel = true }) => {
  const handleChange = (index, key, val) => {
    const updated = [...value];
    updated[index][key] = key === "level" ? parseInt(val) : val;
    onChange(updated);
  };

  const addSkill = () => {
    if (value.length >= max) return; // Prevent adding more than max
    onChange([...value, { name: "", level: 0 }]);
  };

  const removeSkill = (index) => {
    const updated = [...value];
    updated.splice(index, 1);
    onChange(updated);
  };

  return (
    <div className="space-y-4">
      {value.map((skill, index) => (
        <div key={index} className="space-y-1 border border-gray-200 p-3 rounded">
          <div className="flex gap-2">
            <input
              type="text"
              placeholder="Skill Name"
              value={skill.name}
              onChange={(e) => handleChange(index, "name", e.target.value)}
              className="w-1/2 border rounded px-2 py-1"
            />
            {showLevel && (<input
              type="number"
              placeholder="Level (%)"
              value={skill.level}
              min="0"
              max="100"
              onChange={(e) => handleChange(index, "level", e.target.value)}
              className="w-1/2 border rounded px-2 py-1"
            />)}
          </div>
          <button
            type="button"
            onClick={() => removeSkill(index)}
            className="text-red-500 text-xs hover:underline"
          >
            Remove Skill
          </button>
        </div>
      ))}

      {/* 👇 Only show this if limit not reached */}
      {value.length < max && (
        <button
          type="button"
          onClick={addSkill}
          className="text-blue-600 text-sm hover:underline mt-2"
        >
          + Add Skill
        </button>
      )}

      {/* 👇 Optional message if max reached */}
      {value.length >= max && (
        <p className="text-xs text-gray-500 mt-1">
          Maximum of {max} skills reached.
        </p>
      )}
    </div>
  );
};
