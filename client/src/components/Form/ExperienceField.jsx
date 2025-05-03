import React from "react";

export const ExperianceField = ({ name, value, onChange, max = 2, showAchievements = true }) => {
  const handleChange = (index, key, val) => {
    const updated = [...value];
    updated[index] = { ...updated[index], [key]: val };
    onChange(updated);
  };

  const addExperience = () => {
    if (value.length < max) {
      onChange([...value, { role: "", company: "", time: "", achievements: [] }]);
    }
  };

  const removeExperience = (index) => {
    const updated = value.filter((_, i) => i !== index);
    onChange(updated);
  };

  const handleAchievementInputChange = (index, achievementValue) => {
    const updated = [...value];
    updated[index].newAchievement = achievementValue;
    onChange(updated);
  };

  const addAchievement = (index) => {
    const updated = [...value];
    const achievement = updated[index].newAchievement?.trim();
    if (achievement) {
      updated[index].achievements.push(achievement);
    }
    updated[index].newAchievement = "";
    onChange(updated);
  };

  const removeAchievement = (expIndex, achIndex) => {
    const updated = [...value];
    updated[expIndex].achievements.splice(achIndex, 1);
    onChange(updated);
  };

  return (
    <div className="space-y-3">
      {value.map((exp, idx) => (
        <div key={idx} className="space-y-2 border p-3 rounded bg-gray-50">
          <input
            type="text"
            placeholder="Role"
            value={exp.role}
            onChange={(e) => handleChange(idx, "role", e.target.value)}
            className="w-full border rounded px-2 py-1"
          />
          <input
            type="text"
            placeholder="Company"
            value={exp.company}
            onChange={(e) => handleChange(idx, "company", e.target.value)}
            className="w-full border rounded px-2 py-1"
          />
          <input
            type="text"
            placeholder="Time Period"
            value={exp.time}
            onChange={(e) => handleChange(idx, "time", e.target.value)}
            className="w-full border rounded px-2 py-1"
          />

          {/* Conditional rendering for Achievements */}
          {showAchievements && (
            <div>
              <label className="block text-sm font-medium">Achievements</label>
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  placeholder="Add an achievement"
                  value={exp.newAchievement || ""}
                  onChange={(e) => handleAchievementInputChange(idx, e.target.value)}
                  className="flex-1 border rounded px-2 py-1"
                />
                <button
                  type="button"
                  onClick={() => addAchievement(idx)}
                  className="text-sm text-blue-600 hover:underline"
                >
                  + Add
                </button>
              </div>
              <ul className="list-disc ml-5 mt-2 space-y-1">
                {(exp.achievements || []).map((ach, achIdx) => (
                  <li key={achIdx} className="flex justify-between items-center">
                    <span>{ach}</span>
                    <button
                      type="button"
                      onClick={() => removeAchievement(idx, achIdx)}
                      className="text-red-500 text-sm hover:underline ml-2"
                    >
                      Remove
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <button
            type="button"
            onClick={() => removeExperience(idx)}
            className="text-red-500 text-sm hover:underline"
          >
            Remove Experience
          </button>
        </div>
      ))}
      {value.length < max && (
        <button
          type="button"
          onClick={addExperience}
          className="text-blue-600 text-sm hover:underline mt-2"
        >
          + Add Experience
        </button>
      )}
      {value.length >= max && (
        <p className="text-xs text-gray-500 mt-1">
          Maximum of {max} experiences reached.
        </p>
      )}
    </div>
  );
};
