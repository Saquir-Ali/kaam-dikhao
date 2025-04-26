import React, { useEffect, useState, Suspense } from "react";
import { useLocation } from "react-router-dom";
import { templateMap } from "../config/templateConfig";
import FormSection from "../components/FormSection";
import PreviewSection from "../components/PreviewSection";
import { useDispatch, useSelector } from "react-redux";
import { fetchTemplateById } from "../Actions/templateActions";

export default function Create() {
  const query = new URLSearchParams(useLocation().search);
  const templateId = query.get("template");

  const dispatch = useDispatch();
  const { data: templateData, loading, error } = useSelector((state) => state.template);

  const [Component, setComponent] = useState(null);
  const [formData, setFormData] = useState({});

  useEffect(() => {
    const selected = templateMap[templateId];
    if (selected) {
      selected.import().then((mod) => setComponent(() => mod.default));
      dispatch(fetchTemplateById(templateId));
    } else {
      setComponent(null);
    }
  }, [templateId]);
  
  console.log("📦 Template Data:", templateData);
  const handleChange = (fieldName, value) => {
    setFormData((prev) => ({ ...prev, [fieldName]: value }));
  };

  return(
    <div className="flex w-full h-screen">
      {loading && <p>Loading template...</p>}
      {error && <p>Error: {error}</p>}
      <FormSection formData={formData} onChange={handleChange}/>
      <div className="w-2/3 p-4">
      <PreviewSection Component={Component} data={formData} />
      </div>
    </div>
  );
}

