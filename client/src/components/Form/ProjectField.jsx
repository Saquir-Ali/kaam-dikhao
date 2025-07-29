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
  showImage = true,
}) => {
  const handleChange = (index, key, val) => {
    const updated = [...value];
    updated[index] = { ...updated[index], [key]: val };
    onChange(updated);
  };

  const handleImageChange = (index, file) => {
    if (!file) return;
    const updated = [...value];
    updated[index] = {
      ...updated[index],
      imageFile: file,
      imagePreview: URL.createObjectURL(file),
    };
    onChange(updated);
  };

  const addProject = () => {
    if (value.length < max) {
      onChange([
        ...value,
        {
          title: "",
          description: "",
          github: "",
          liveURI: "",
          tags: [],
          imageFile: null,
          imagePreview: null,
          newTag: "",
        },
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

    if (!tag) return;

    const existingTags = Array.isArray(updated[index].tags)
      ? [...updated[index].tags]
      : [];

    if (!existingTags.includes(tag)) {
      updated[index] = {
        ...updated[index],
        tags: [...existingTags, tag],
        newTag: "",
      };
      onChange(updated);
    }
  };

  const removeTag = (projectIndex, tagIndex) => {
    const updated = [...value];
    updated[projectIndex].tags.splice(tagIndex, 1);
    onChange(updated);
  };

  return (
    <div className="space-y-6">
           {" "}
      {value.map((project, idx) => (
        <div
          key={idx}
          className="bg-white border border-gray-300 rounded-lg shadow-sm p-5 space-y-4"
        >
                   {" "}
          <input
            type="text"
            placeholder="Project Title"
            value={project.title}
            onChange={(e) => handleChange(idx, "title", e.target.value)}
            className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500"
          />
                   {" "}
          <textarea
            placeholder="Description"
            value={project.description}
            onChange={(e) => handleChange(idx, "description", e.target.value)}
            rows={3}
            className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 resize-y"
          />
                   {" "}
          {showGithub && (
            <input
              type="url"
              placeholder="GitHub URL"
              value={project.github}
              onChange={(e) => handleChange(idx, "github", e.target.value)}
              className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500"
            />
          )}
                   {" "}
          {showLiveURI && (
            <input
              type="url"
              placeholder="Live Site URL"
              value={project.liveURI}
              onChange={(e) => handleChange(idx, "liveURI", e.target.value)}
              className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500"
            />
          )}
                   {" "}
          {showTags && (
            <div>
                           {" "}
              <label className="text-sm font-medium text-gray-700">Tags</label> 
                         {" "}
              <div className="flex gap-2 mt-1">
                               {" "}
                <input
                  type="text"
                  placeholder="Add tag"
                  value={project.newTag || ""}
                  onChange={(e) => handleTagInputChange(idx, e.target.value)}
                  className="flex-1 rounded-md border border-gray-300 px-3 py-2 text-sm"
                />
                               {" "}
                <button
                  type="button"
                  onClick={() => addTag(idx)}
                  className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-1.5 rounded-md text-sm"
                >
                                    + Add                {" "}
                </button>
                             {" "}
              </div>
                           {" "}
              <div className="flex flex-wrap gap-2 mt-2">
                               {" "}
                {(project.tags || []).map((tag, tagIdx) => (
                  <span
                    key={tagIdx}
                    className="flex items-center bg-blue-100 text-blue-700 px-3 py-1.5 rounded-full text-sm"
                  >
                                        {tag}                   {" "}
                    <button
                      type="button"
                      onClick={() => removeTag(idx, tagIdx)}
                      className="ml-2 text-red-500 hover:text-red-700 text-xs"
                    >
                                            ×                    {" "}
                    </button>
                                     {" "}
                  </span>
                ))}
                             {" "}
              </div>
                         {" "}
            </div>
          )}
                   {" "}
          {showImage && (
            <div>
                           {" "}
              <label className="block text-sm font-medium text-gray-700 mb-1">
                                Project Image              {" "}
              </label>
                           {" "}
              <input
                type="file"
                accept="image/*"
                onChange={(e) => handleImageChange(idx, e.target.files[0])}
                className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm"
              />
                           {" "}
              {project.imagePreview && (
                <img
                  src={project.imagePreview}
                  alt="Preview"
                  className="mt-2 rounded-md border h-32 object-cover"
                />
              )}
                         {" "}
            </div>
          )}
                   {" "}
          <div className="flex justify-end">
                       {" "}
            <button
              type="button"
              onClick={() => removeProject(idx)}
              className="text-red-500 text-sm hover:underline"
            >
                            ✖ Remove Project            {" "}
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
          onClick={addProject}
          className="px-4 py-2 text-sm text-blue-700 bg-blue-100 hover:bg-blue-200 rounded transition"
        >
                    + Add Project        {" "}
        </button>
      )}
           {" "}
      {value.length >= max && (
        <p className="text-xs text-gray-500">
                    Maximum of {max} projects reached.        {" "}
        </p>
      )}
         {" "}
    </div>
  );
};
