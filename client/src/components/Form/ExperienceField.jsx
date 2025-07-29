import React from "react";

export const ExperianceField = ({
  name,
  value,
  onChange,
  max = 2,
  showAchievements = true,
}) => {
  const handleChange = (index, key, val) => {
    const updated = [...value];
    updated[index] = { ...updated[index], [key]: val };
    onChange(updated);
  };

  const addExperience = () => {
    if (value.length < max) {
      onChange([
        ...value,
        { role: "", company: "", time: "", achievements: [] },
      ]);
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
    <div className="space-y-6">
           {" "}
      {value.map((exp, idx) => (
        <div
          key={idx}
          className="space-y-4 border border-gray-300 p-5 rounded-lg shadow-sm bg-white"
        >
                   {" "}
          <div className="grid md:grid-cols-2 gap-4">
                       {" "}
            <input
              type="text"
              placeholder="Role"
              value={exp.role}
              onChange={(e) => handleChange(idx, "role", e.target.value)}
              className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500"
            />
                       {" "}
            <input
              type="text"
              placeholder="Company"
              value={exp.company}
              onChange={(e) => handleChange(idx, "company", e.target.value)}
              className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500"
            />
                       {" "}
            <input
              type="text"
              placeholder="Time Period"
              value={exp.time}
              onChange={(e) => handleChange(idx, "time", e.target.value)}
              className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm md:col-span-2 focus:ring-2 focus:ring-blue-500"
            />
                     {" "}
          </div>
                   {" "}
          {showAchievements && (
            <div>
                           {" "}
              <label className="block text-sm font-medium text-gray-700 mb-1">
                                Achievements              {" "}
              </label>
                           {" "}
              <div className="flex gap-2">
                               {" "}
                <input
                  type="text"
                  placeholder="Add an achievement"
                  value={exp.newAchievement || ""}
                  onChange={(e) =>
                    handleAchievementInputChange(idx, e.target.value)
                  }
                  className="flex-1 rounded-md border border-gray-300 px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500"
                />
                               {" "}
                <button
                  type="button"
                  onClick={() => addAchievement(idx)}
                  className="px-4 py-1.5 text-sm text-white bg-blue-600 hover:bg-blue-700 rounded-md transition"
                >
                                    + Add                {" "}
                </button>
                             {" "}
              </div>
                           {" "}
              <ul className="mt-3 list-disc ml-5 space-y-1 text-sm text-gray-700">
                               {" "}
                {(exp.achievements || []).map((ach, achIdx) => (
                  <li key={achIdx} className="flex justify-between items-start">
                                        <span>{ach}</span>                   {" "}
                    <button
                      type="button"
                      onClick={() => removeAchievement(idx, achIdx)}
                      className="text-red-500 hover:underline text-xs ml-2"
                    >
                                            Remove                    {" "}
                    </button>
                                     {" "}
                  </li>
                ))}
                             {" "}
              </ul>
                         {" "}
            </div>
          )}
                   {" "}
          <div className="flex justify-end">
                       {" "}
            <button
              type="button"
              onClick={() => removeExperience(idx)}
              className="text-red-500 text-sm hover:underline"
            >
                            ✖ Remove Experience            {" "}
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
            onClick={addExperience}
            className="px-4 py-2 bg-blue-100 text-blue-700 rounded hover:bg-blue-200 text-sm transition"
          >
                        + Add Experience          {" "}
          </button>
                 {" "}
        </div>
      )}
           {" "}
      {value.length >= max && (
        <p className="text-xs text-gray-500 mt-1">
                    Maximum of {max} experiences reached.        {" "}
        </p>
      )}
         {" "}
    </div>
  );
};
