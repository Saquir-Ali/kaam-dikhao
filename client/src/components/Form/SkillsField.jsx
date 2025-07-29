// // Used in Dynamic Form

// import React from "react";

// export const SkillField = ({ value = [], onChange, max = 10, showLevel = true }) => {
//   const handleChange = (index, key, val) => {
//     const updated = [...value];
//     updated[index][key] = key === "level" ? parseInt(val) : val;
//     onChange(updated);
//   };

//   const addSkill = () => {
//     if (value.length >= max) return; // Prevent adding more than max
//     onChange([...value, { name: "", level: 0 }]);
//   };

//   const removeSkill = (index) => {
//     const updated = [...value];
//     updated.splice(index, 1);
//     onChange(updated);
//   };

//   return (
//     <div className="space-y-4">
//       {value.map((skill, index) => (
//         <div key={index} className="space-y-1 border border-gray-200 p-3 rounded">
//           <div className="flex gap-2">
//             <input
//               type="text"
//               placeholder="Skill Name"
//               value={skill.name}
//               onChange={(e) => handleChange(index, "name", e.target.value)}
//               className="w-1/2 border rounded px-2 py-1"
//             />
//             {showLevel && (<input
//               type="number"
//               placeholder="Level (%)"
//               value={skill.level}
//               min="0"
//               max="100"
//               onChange={(e) => handleChange(index, "level", e.target.value)}
//               className="w-1/2 border rounded px-2 py-1"
//             />)}
//           </div>
//           <button
//             type="button"
//             onClick={() => removeSkill(index)}
//             className="text-red-500 text-xs hover:underline"
//           >
//             Remove Skill
//           </button>
//         </div>
//       ))}

//       {/* 👇 Only show this if limit not reached */}
//       {value.length < max && (
//         <button
//           type="button"
//           onClick={addSkill}
//           className="text-blue-600 text-sm hover:underline mt-2"
//         >
//           + Add Skill
//         </button>
//       )}

//       {/* 👇 Optional message if max reached */}
//       {value.length >= max && (
//         <p className="text-xs text-gray-500 mt-1">
//           Maximum of {max} skills reached.
//         </p>
//       )}
//     </div>
//   );
// };

import React, { useState } from "react";

export const SkillField = ({
  value = [],
  onChange,
  max = 10,
  showLevel = true,
}) => {
  const [newSkill, setNewSkill] = useState({ name: "", level: 0 });

  const handleChange = (key, val) => {
    setNewSkill((prev) => ({
      ...prev,
      [key]: key === "level" ? parseInt(val) : val,
    }));
  };

  const addSkill = () => {
    if (value.length >= max || !newSkill.name.trim()) return;
    onChange([...value, newSkill]);
    setNewSkill({ name: "", level: 0 });
  };

  const removeSkill = (index) => {
    const updated = [...value];
    updated.splice(index, 1);
    onChange(updated);
  };

  return (
    <div className="space-y-5">
      {/* Existing skill tags */}
      <div className="flex flex-wrap gap-2">
        {value.map((skill, index) => (
          <div
            key={index}
            className="flex items-center bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-xs shadow"
          >
            <span className="font-semibold">{skill.name}</span>
            {showLevel && (
              <span className="ml-1 text-gray-600">({skill.level}%)</span>
            )}
            <button
              type="button"
              onClick={() => removeSkill(index)}
              className="ml-2 text-red-500 hover:text-red-700 font-bold"
            >
              ×
            </button>
          </div>
        ))}
      </div>

      {/* Input Section */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
        {/* Skill Name */}
        <input
          type="text"
          placeholder="Skill name"
          value={newSkill.name}
          onChange={(e) => handleChange("name", e.target.value)}
          className="w-full sm:w-1/3 rounded-md border border-gray-300 px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500"
        />

        {/* Slider with Label */}
        {showLevel && (
          <div className="w-full sm:w-1/3">
            <label className="block text-sm text-gray-700 mb-1">
              Skill Level:{" "}
              <span className="font-medium">{newSkill.level}%</span>
            </label>
            <input
              type="range"
              min="0"
              max="100"
              step="5"
              value={newSkill.level}
              onChange={(e) => handleChange("level", e.target.value)}
              className="w-full h-2 bg-blue-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
            />
          </div>
        )}

        {/* Add Skill Button */}
        <div className="w-full sm:w-auto">
          <button
            type="button"
            onClick={addSkill}
            className="w-full sm:w-auto px-4 py-2 bg-blue-600 text-white rounded-md text-sm hover:bg-blue-700 transition"
          >
            + Add Skill
          </button>
        </div>
      </div>

      {/* Max limit warning */}
      {value.length >= max && (
        <p className="text-xs text-gray-500">
          Maximum of {max} skills reached.
        </p>
      )}
    </div>
  );
};
