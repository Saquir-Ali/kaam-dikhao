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

export const SkillField = ({ value = [], onChange, max = 10, showLevel = true }) => {
  const [newSkill, setNewSkill] = useState({ name: "", level: 0 });

  // Update skill name or level
  const handleChange = (key, val) => {
    setNewSkill((prev) => ({
      ...prev,
      [key]: key === "level" ? parseInt(val) : val,
    }));
  };

  // Add a new skill tag
  const addSkill = () => {
    if (value.length >= max) return; // Prevent adding more than max
    if (!newSkill.name.trim()) return; // Avoid adding empty skill
    onChange([...value, newSkill]);
    setNewSkill({ name: "", level: 0 }); // Reset the input
  };

  // Remove a specific skill
  const removeSkill = (index) => {
    const updated = [...value];
    updated.splice(index, 1);
    onChange(updated);
  };

  return (
    <div className="space-y-4">
      {/* Displaying existing skills as tags */}
      <div className="flex flex-wrap gap-2">
        {value.map((skill, index) => (
          <div
            key={index}
            className="flex items-center bg-blue-200 text-blue-800 px-3 py-1 rounded-full"
          >
            <span>{skill.name}</span>
            {showLevel && <span className="ml-2 text-sm">({skill.level}%)</span>}
            <button
              type="button"
              onClick={() => removeSkill(index)}
              className="ml-2 text-red-500 text-xs hover:underline"
            >
              x
            </button>
          </div>
        ))}
      </div>

      {/* New skill input area */}
      <div className="flex items-center gap-2 mt-3">
        <input
          type="text"
          placeholder="Add a skill"
          value={newSkill.name}
          onChange={(e) => handleChange("name", e.target.value)}
          className="w-1/2 border rounded px-2 py-1"
        />
        {showLevel && (
          <input
            type="number"
            placeholder="Level (%)"
            value={newSkill.level}
            min="0"
            max="100"
            onChange={(e) => handleChange("level", e.target.value)}
            className="w-1/4 border rounded px-2 py-1"
          />
        )}
        <button
          type="button"
          onClick={addSkill}
          className="text-blue-600 text-sm hover:underline"
        >
          + Add Skill
        </button>
      </div>

      {/* Message if max limit is reached */}
      {value.length >= max && (
        <p className="text-xs text-gray-500 mt-1">
          Maximum of {max} skills reached.
        </p>
      )}
    </div>
  );
};
