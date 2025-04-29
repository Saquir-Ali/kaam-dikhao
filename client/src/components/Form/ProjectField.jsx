import React from "react";

export const ProjectField = ({ name, label, value, onChange, max }) => {
  const handleChange = (index, key, val) => {
    const updated = [...value];
    updated[index] = { ...updated[index], [key]: val };
    onChange(updated);
  };

  const addProject = () => {
    if (value.length < max) {
      onChange([...value, { title: "", description: "", github: "", liveUri: "" }]);
    }
  };

  const removeProject = (index) => {
    const updated = value.filter((_, i) => i !== index);
    onChange(updated);
  };

  return (
    <div className="space-y-3">
      {value.map((project, idx) => (
        <div key={idx} className="space-y-2 border p-3 rounded bg-gray-50">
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
          <input
            type="text"
            placeholder="GitHub URL"
            value={project.github}
            onChange={(e) => handleChange(idx, "github", e.target.value)}
            className="w-full border rounded px-2 py-1"
          />
          <input
            type="text"
            placeholder="Live Site URL"
            value={project.liveUri}
            onChange={(e) => handleChange(idx, "liveUri", e.target.value)}
            className="w-full border rounded px-2 py-1"
          />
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
    </div>
  );
};
