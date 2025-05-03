// import React from "react";

// export const ProjectField = ({ name, label, value, onChange, max }) => {
//   const handleChange = (index, key, val) => {
//     const updated = [...value];
//     updated[index] = { ...updated[index], [key]: val };
//     onChange(updated);
//   };

//   const addProject = () => {
//     if (value.length < max) {
//       onChange([...value, { title: "", description: "", github: "", liveURI: "", tags: [] }]);
//     }
//   };

//   const removeProject = (index) => {
//     const updated = value.filter((_, i) => i !== index);
//     onChange(updated);
//   };

//   const handleTagInputChange = (index, tagValue) => {
//     const updated = [...value];
//     updated[index].newTag = tagValue;
//     onChange(updated);
//   };

//   const addTag = (index) => {
//     const updated = [...value];
//     const tag = updated[index].newTag?.trim();
//     if (tag && !updated[index].tags.includes(tag)) {
//       updated[index].tags.push(tag);
//     }
//     updated[index].newTag = "";
//     onChange(updated);
//   };

//   const removeTag = (projectIndex, tagIndex) => {
//     const updated = [...value];
//     updated[projectIndex].tags.splice(tagIndex, 1);
//     onChange(updated);
//   };


//   return (
//     <div className="space-y-3">
//       {value.map((project, idx) => (
//         <div key={idx} className="space-y-2 border p-3 rounded bg-gray-50">
//           <input
//             type="text"
//             placeholder="Project Title"
//             value={project.title}
//             onChange={(e) => handleChange(idx, "title", e.target.value)}
//             className="w-full border rounded px-2 py-1"
//           />
//           <textarea
//             placeholder="Description"
//             value={project.description}
//             onChange={(e) => handleChange(idx, "description", e.target.value)}
//             className="w-full border rounded px-2 py-1"
//           />
//           <input
//             type="text"
//             placeholder="GitHub URL"
//             value={project.github}
//             onChange={(e) => handleChange(idx, "github", e.target.value)}
//             className="w-full border rounded px-2 py-1"
//           />
//           <input
//             type="text"
//             placeholder="Live Site URL"
//             value={project.liveURI}
//             onChange={(e) => handleChange(idx, "liveURI", e.target.value)}
//             className="w-full border rounded px-2 py-1"
//           />

//           {/* Tag input and list */}
//           <div>
//             <label className="block text-sm font-medium">Tags</label>
//             <div className="flex items-center gap-2">
//               <input
//                 type="text"
//                 placeholder="Add a tag"
//                 value={project.newTag || ""}
//                 onChange={(e) => handleTagInputChange(idx, e.target.value)}
//                 className="flex-1 border rounded px-2 py-1"
//               />
//               <button
//                 type="button"
//                 onClick={() => addTag(idx)}
//                 className="text-sm text-blue-600 hover:underline"
//               >
//                 + Add Tag
//               </button>
//             </div>
//             <div className="flex flex-wrap gap-2 mt-2">
//               {(project.tags || []).map((tag, tagIdx) => (
//                 <span
//                   key={tagIdx}
//                   className="inline-flex items-center bg-gray-200 px-2 py-1 rounded-full text-sm"
//                 >
//                   {tag}
//                   <button
//                     type="button"
//                     onClick={() => removeTag(idx, tagIdx)}
//                     className="ml-1 text-red-500 hover:text-red-700"
//                   >
//                     &times;
//                   </button>
//                 </span>
//               ))}
//             </div>
//           </div>


//           <button
//             type="button"
//             onClick={() => removeProject(idx)}
//             className="text-red-500 text-sm hover:underline"
//           >
//             Remove Project
//           </button>
//         </div>
//       ))}
//       {value.length < max && (
//         <button
//           type="button"
//           onClick={addProject}
//           className="text-blue-600 text-sm hover:underline mt-2"
//         >
//           + Add Project
//         </button>
//       )}
//       {value.length >= max && (
//         <p className="text-xs text-gray-500 mt-1">
//           Maximum of {max} projects reached.
//         </p>
//       )}
//     </div>
//   );
// };

import React from "react";

export const ProjectField = ({
  name,
  label,
  value,
  onChange,
  max,
  showGithub = true,
  showLiveURI = true,
  showTags = true,
}) => {
  const handleChange = (index, key, val) => {
    const updated = [...value];
    updated[index] = { ...updated[index], [key]: val };
    onChange(updated);
  };

  const addProject = () => {
    if (value.length < max) {
      onChange([
        ...value,
        { title: "", description: "", github: "", liveURI: "", tags: [] },
      ]);
    }
  };

  const removeProject = (index) => {
    const updated = value.filter((_, i) => i !== index);
    onChange(updated);
  };

  const handleTagInputChange = (index, tagValue) => {
    const updated = [...value];
    updated[index].newTag = tagValue;
    onChange(updated);
  };

  const addTag = (index) => {
    const updated = [...value];
    const tag = updated[index].newTag?.trim();
    if (tag && !updated[index].tags.includes(tag)) {
      updated[index].tags.push(tag);
    }
    updated[index].newTag = "";
    onChange(updated);
  };

  const removeTag = (projectIndex, tagIndex) => {
    const updated = [...value];
    updated[projectIndex].tags.splice(tagIndex, 1);
    onChange(updated);
  };

  return (
    <div className="space-y-4">
      {value.map((project, idx) => (
        <div key={idx} className="space-y-3 border p-4 rounded bg-gray-50">
          <input
            type="text"
            placeholder="Project Title"
            value={project.title}
            onChange={(e) => handleChange(idx, "title", e.target.value)}
            className="w-full border rounded px-2 py-1"
          />

          <textarea
            placeholder="Description"
            value={project.description}
            onChange={(e) => handleChange(idx, "description", e.target.value)}
            className="w-full border rounded px-2 py-1"
          />

          {showGithub && (
            <input
              type="text"
              placeholder="GitHub URL"
              value={project.github}
              onChange={(e) => handleChange(idx, "github", e.target.value)}
              className="w-full border rounded px-2 py-1"
            />
          )}

          {showLiveURI && (
            <input
              type="text"
              placeholder="Live Site URL"
              value={project.liveURI}
              onChange={(e) => handleChange(idx, "liveURI", e.target.value)}
              className="w-full border rounded px-2 py-1"
            />
          )}

          {showTags && (
            <div>
              <label className="block text-sm font-medium">Tags</label>
              <div className="flex gap-2 items-center mb-2">
                <input
                  type="text"
                  placeholder="Add a tag"
                  value={project.newTag || ""}
                  onChange={(e) => handleTagInputChange(idx, e.target.value)}
                  className="flex-1 border rounded px-2 py-1"
                />
                <button
                  type="button"
                  onClick={() => addTag(idx)}
                  className="px-3 py-1 bg-blue-600 text-white text-sm rounded hover:bg-blue-700"
                >
                  + Add
                </button>
              </div>

              <div className="flex flex-wrap gap-2">
                {(project.tags || []).map((tag, tagIdx) => (
                  <span
                    key={tagIdx}
                    className="flex items-center bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm"
                  >
                    {tag}
                    <button
                      type="button"
                      onClick={() => removeTag(idx, tagIdx)}
                      className="ml-2 text-red-500 hover:text-red-700"
                    >
                      ×
                    </button>
                  </span>
                ))}
              </div>
            </div>
          )}

          <button
            type="button"
            onClick={() => removeProject(idx)}
            className="text-red-500 text-sm hover:underline"
          >
            Remove Project
          </button>
        </div>
      ))}

      {value.length < max && (
        <button
          type="button"
          onClick={addProject}
          className="text-blue-600 text-sm hover:underline mt-2"
        >
          + Add Project
        </button>
      )}
      {value.length >= max && (
        <p className="text-xs text-gray-500">Maximum of {max} projects reached.</p>
      )}
    </div>
  );
};
