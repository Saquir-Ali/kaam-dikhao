import { useParams } from "react-router-dom";
import { useEffect, useState, Suspense } from "react";

import { templateMap } from "../config/templateConfig";
import PreviewSection from "../components/Template/PreviewSection";

export default function TemplatePreview() {
  const { templateId } = useParams();
  const [Component, setComponent] = useState(null);

  useEffect(() => {
    if (!templateId) return;

    const selected = templateMap[templateId];
    if (selected) {
      selected.import().then((mod) => {
        setComponent(() => mod.default);
      });
    } else {
      setComponent(null);
    }
  }, [templateId]);

  if (!templateId) {
    return <p className="p-4 text-red-500">Template ID is missing.</p>;
  }

  return (
    <Suspense fallback={<p className="p-4">Loading template preview...</p>}>
      <PreviewSection Component={Component} />
    </Suspense>
  );
}
