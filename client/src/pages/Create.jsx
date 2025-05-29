import React, { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";

import { templateMap } from "../config/templateConfig";
import FormSection from "../components/Form/FormSection";
import PreviewSection from "../components/Template/PreviewSection";
import { fetchTemplateById } from "../../features/template/templateActions";
import { parseSubmissionFieldValues } from "../../utils/parseFieldValues.js";

export default function Create() {
  const dispatch = useDispatch();
  const query = new URLSearchParams(useLocation().search);
  const templateId = query.get("template");

  const { template, submission } = useSelector((state) => state);
  const { current: templateData, loading, error } = template;

  const { userSubmissions } = submission;
  const userSubmittedValues = parseSubmissionFieldValues(
    userSubmissions,
    templateId
  );
  const [Component, setComponent] = useState(null);
  const [formData, setFormData] = useState({});

  useEffect(() => {
    if (!templateId) {
      setComponent(null);
      return;
    }

    const selected = templateMap[templateId];
    if (selected) {
      selected.import().then((mod) => setComponent(() => mod.default));
      dispatch(fetchTemplateById(templateId));
    } else {
      setComponent(null);
    }
  }, [templateId, dispatch]);

  const handleChange = (fieldName, value) => {
    setFormData((prev) => ({ ...prev, [fieldName]: value }));
  };

  if (!templateId)
    return <p className="p-4">Invalid or missing template ID.</p>;
  if (loading) return <p className="p-4">Loading template...</p>;
  if (error) return <p className="p-4 text-red-600">Error: {error}</p>;
  return (
    <div className="flex w-full h-screen bg-gray-50">
      {/* Left Form Section (30% width) */}
      <div className="w-1/3 h-full bg-white border-r border-gray-200 p-6 overflow-y-auto z-40">
        <FormSection formData={formData} onChange={handleChange} />
      </div>
      {/* Right Portfolio Preview Section (70% width) */}
      <div className="w-2/3 h-full relative overflow-y-auto bg-gray-50">
        <div className="min-h-full w-full">
          <PreviewSection
            Component={Component}
            data={{ ...userSubmittedValues, ...formData }}
          />
        </div>
      </div>
    </div>
  );
}
