import { useMemo } from "react";
import normalizeProjects from "../../../utils/normalizeProjects";
import { AboutField } from "./AboutField";
import { EducationField } from "./EducationField";
import { ExperianceField } from "./ExperienceField";
import { ExpertiseField } from "./ExpertiseField";
import { InterestField } from "./InterestField";
import { MyJourneyField } from "./MyJourneyField";
import { ProjectField } from "./ProjectField";
import { SkillField } from "./SkillsField";
import { SocialField } from "./SocialField";
import { StatsField } from "./StatsField";

export const DynamicFormFields = ({ fields, formData, onChange }) => {
  const baseInputStyles =
    "mt-1 w-full rounded-md border border-gray-300 px-3 py-2 text-sm shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500";

  // Normalize all projects fields ahead of rendering
  const normalizedProjectsMap = useMemo(() => {
    const result = {};
    fields.forEach((field) => {
      if (field.type === "projects") {
        result[field.name] = normalizeProjects(formData[field.name] || []);
      }
    });
    return result;
  }, [fields, formData]);

  const handleInputChange = (e, field) => {
    const { name, value, files, type } = e.target;
    const config = field.config || {};

    if (type === "file") {
      const selected =
        field.type === "imageList" || field.type === "file"
          ? config.max && config.max > 1
            ? Array.from(files).slice(0, config.max)
            : files[0]
          : files[0];
      onChange(name, selected);
    } else {
      onChange(name, value);
    }
  };

  const renderField = (field, index) => {
    const config = field.config || {};

    switch (field.type) {
      case "text":
      case "url":
        return (
          <input
            key={index}
            type={field.type}
            id={field.name}
            name={field.name}
            required={field.required}
            placeholder={field.label}
            value={formData[field.name] || ""}
            onChange={(e) => handleInputChange(e, field)}
            className={baseInputStyles}
          />
        );

      case "textarea":
        return (
          <textarea
            key={index}
            id={field.name}
            name={field.name}
            placeholder={field.label}
            rows="4"
            value={formData[field.name] || ""}
            onChange={(e) => handleInputChange(e, field)}
            className={baseInputStyles}
          />
        );

      case "image":
      case "imageList":
        return (
          <input
            key={index}
            type="file"
            id={field.name}
            accept="image/*"
            name={field.name}
            multiple={field.type === "imageList"}
            onChange={(e) => handleInputChange(e, field)}
            className="mt-1 w-full text-sm"
          />
        );

      case "file":
        return (
          <input
            key={index}
            type="file"
            id={field.name}
            name={field.name}
            accept={config.allowedMimeTypes?.join(',')}
            multiple={config.max && config.max > 1}
            onChange={(e) => handleInputChange(e, field)}
            className="mt-1 w-full text-sm"
          />
        );

      case "projects":
        return (
          <ProjectField
            key={field.name}
            name={field.name}
            label={field.label}
            value={normalizedProjectsMap[field.name]}
            onChange={(newValue) => onChange(field.name, newValue)}
            max={config.max || 5}
            showGithub={config.showGithub !== false}
            showLiveURI={config.showLiveURI !== false}
            showTags={config.showTags !== false}
            showImage={config?.showImage !== false}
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

      case "education":
        return (
          <EducationField
            key={field.name}
            value={formData[field.name] || []}
            max={config.max || 4}
            onChange={(newValue) => onChange(field.name, newValue)}
          />
        );

      case "interests":
        return (
          <InterestField
            key={field.name}
            value={formData[field.name] || []}
            max={config.max || 6}
            showDescription={config.showDescription !== false}
            showIcon={config.showIcons !== false}
            onChange={(newValue) => onChange(field.name, newValue)}
          />
        );

      case "expertise":
        return (
          <ExpertiseField
            key={field.name}
            value={formData[field.name] || []}
            max={config.max || 6}
            showIcon={config.showIcons !== false}
            onChange={(newValue) => onChange(field.name, newValue)}
          />
        );

      case "about":
        return (
          <AboutField
            key={field.name}
            value={formData[field.name] || []}
            max={config.max || 6}
            onChange={(newValue) => onChange(field.name, newValue)}
          />
        );

      case "stats":
        return (
          <StatsField
            key={field.name}
            value={formData[field.name] || []}
            max={config.max || 6}
            onChange={(newValue) => onChange(field.name, newValue)}
          />
        );

      case "myJourney":
        return (
          <MyJourneyField
            key={field.name}
            value={formData[field.name] || []}
            max={config.max || 6}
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
        <div key={field.name}>
          <label htmlFor={field.name} className="block text-sm font-medium text-gray-700 mb-1">
            {field.label}
            {field.required && <span className="text-red-500 ml-1">*</span>}
          </label>
          {renderField(field, index)}
        </div>
      ))}
    </>
  );
};
