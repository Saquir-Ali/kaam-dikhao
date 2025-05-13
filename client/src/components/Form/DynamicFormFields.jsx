import { ExperianceField } from "./ExperienceField";
import { ProjectField } from "./ProjectField";
import { SkillField } from "./SkillsField";
import { SocialField } from "./SocialField";

export const DynamicFormFields = ({ fields, formData, onChange }) => {
  const baseInputStyles =
    "mt-1 w-full rounded-md border border-gray-300 px-3 py-2 text-sm shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500";

  // const renderField = (field, index) => {
  //   const config = field.config || {};

  //   const handleInputChange = (e) => {
  //     const { name, value, files, type } = e.target;
  //     if (type === "file") {
  //       const selected = field.type === "imageList" ? Array.from(files) : files[0];
  //       onChange(name, selected);
  //     } else {
  //       onChange(name, value);
  //     }
  //   };

  //   switch (field.type) {
  //     case "text":
  //     case "url":
  //       return (
  //         <input
  //           key={index}
  //           type={field.type}
  //           name={field.name}
  //           required={field.required}
  //           placeholder={field.label}
  //           value={formData[field.name] || ""}
  //           onChange={handleInputChange}
  //           className={baseInputStyles}
  //         />
  //       );

  //     case "textarea":
  //       return (
  //         <textarea
  //           key={index}
  //           name={field.name}
  //           placeholder={field.label}
  //           rows="4"
  //           value={formData[field.name] || ""}
  //           onChange={handleInputChange}
  //           className={baseInputStyles}
  //         />
  //       );

  //     case "image":
  //     case "imageList":
  //       return (
  //         <input
  //           key={index}
  //           type="file"
  //           accept="image/*"
  //           name={field.name}
  //           multiple={field.type === "imageList"}
  //           onChange={handleInputChange}
  //           className="mt-1 w-full text-sm"
  //         />
  //       );
  //     case "projects":
  //       return (
  //         <ProjectField
  //           key={field.name}
  //           name={field.name}
  //           label={field.label}
  //           value={formData[field.name] || []}
  //           max={config.max || 5}
  //           showGithub={config.showGithub !== false}
  //           showLiveURI={config.showLiveURI !== false}
  //           showTags={config.showTags!== false}
  //           onChange={(newValue) => onChange(field.name, newValue)}
  //         />
  //       );

  //     case "social":
  //       return (
  //         <div key={field.name} className="mt-4">
  //           <SocialField
  //             socialData={formData[field.name] || []}
  //             max={config.max || 6}
  //             onChange={(updatedSocial) => onChange(field.name, updatedSocial)}
  //           />
  //         </div>
  //       );
  //     case "skills":
  //       return (
  //         <SkillField
  //           key={field.name}
  //           value={formData[field.name] || []}
  //           showLevel={config.showLevel !== false}
  //           max={config.max || 10}
  //           onChange={(newValue) => onChange(field.name, newValue)}
  //         />
  //       );

  //     case "experience":
  //       return (
  //         <ExperianceField
  //           key={field.name}
  //           value={formData[field.name] || []}
  //           max={config.max || 6}
  //           showAchievements={config.showAchievements !== false}
  //           onChange={(newValue) => onChange(field.name, newValue)}
  //         />
  //       );
  //     default:
  //       return null;
  //   }
  // };


  const renderField = (field, index) => {
    const config = field.config || {};

    const handleInputChange = (e) => {
      const { name, value, files, type } = e.target;
      if (type === "file") {
        const selected = field.type === "imageList" || field.type === "file"
          ? config.max && config.max > 1
            ? Array.from(files).slice(0, config.max)
            : files[0]
          : files[0];
        onChange(name, selected);
      } else {
        onChange(name, value);
      }
    };

    switch (field.type) {
      case "text":
      case "url":
        return (
          <input
            key={index}
            type={field.type}
            name={field.name}
            required={field.required}
            placeholder={field.label}
            value={formData[field.name] || ""}
            onChange={handleInputChange}
            className={baseInputStyles}
          />
        );

      case "textarea":
        return (
          <textarea
            key={index}
            name={field.name}
            placeholder={field.label}
            rows="4"
            value={formData[field.name] || ""}
            onChange={handleInputChange}
            className={baseInputStyles}
          />
        );

      case "image":
      case "imageList":
        return (
          <input
            key={index}
            type="file"
            accept="image/*"
            name={field.name}
            multiple={field.type === "imageList"}
            onChange={handleInputChange}
            className="mt-1 w-full text-sm"
          />
        );
      case "file":
        return (
          <input
            key={index}
            type="file"
            name={field.name}
            accept={config.allowedMimeTypes?.join(',')}
            multiple={config.max && config.max > 1}
            onChange={handleInputChange}
            className="mt-1 w-full text-sm"
          />
        );
      case "projects":
        return (
          <ProjectField
            key={field.name}
            name={field.name}
            label={field.label}
            value={formData[field.name] || []}
            max={config.max || 5}
            showGithub={config.showGithub !== false}
            showLiveURI={config.showLiveURI !== false}
            showTags={config.showTags!== false}
            onChange={(newValue) => onChange(field.name, newValue)}
          />
        );

      case "social":
        return (
          <div key={field.name} className="mt-4">
            <SocialField
              socialData={formData[field.name] || []}
              max={config.max || 6}
              onChange={(updatedSocial) => onChange(field.name, updatedSocial)}
            />
          </div>
        );
      case "skills":
        return (
          <SkillField
            key={field.name}
            value={formData[field.name] || []}
            showLevel={config.showLevel !== false}
            max={config.max || 10}
            onChange={(newValue) => onChange(field.name, newValue)}
          />
        );

      case "experience":
        return (
          <ExperianceField
            key={field.name}
            value={formData[field.name] || []}
            max={config.max || 6}
            showAchievements={config.showAchievements !== false}
            onChange={(newValue) => onChange(field.name, newValue)}
          />
        );
      default:
        return null;
    }
  };
  return (
    <>
      {fields.map((field, index) => (
        <div key={index}>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            {field.label}
            {field.required && <span className="text-red-500 ml-1">*</span>}
          </label>
          {renderField(field, index)}
        </div>
      ))}
    </>
  );
};