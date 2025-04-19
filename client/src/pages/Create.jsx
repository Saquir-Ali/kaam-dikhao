import React, { useEffect, useState, Suspense } from "react";
import { useLocation } from "react-router-dom";
import { templateMap } from "../config/templateConfig"; 
import FormSection from "../components/FormSection";
import PreviewSection from "../components/PreviewSection";

export default function Create() {
  const query = new URLSearchParams(useLocation().search);
  const templateId = query.get("template");

  const [Component, setComponent] = useState(null);

  useEffect(() => {
    const selected = templateMap[templateId];
    if (selected) {
      selected.import().then((mod) => setComponent(() => mod.default));
    } else {
      setComponent(null);
    }
  }, [templateId]);
 
  return(
  <div className="flex w-full h-screen">
    <FormSection />
    <PreviewSection Component={Component} />
  </div>
  );
}

