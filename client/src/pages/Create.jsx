// import React, { useEffect, useState, Suspense } from "react";
// import { data, useLocation } from "react-router-dom";
// import { templateMap } from "../config/templateConfig";
// import FormSection from "../components/Form/FormSection";
// import PreviewSection from "../components/Template/PreviewSection";
// import { useDispatch, useSelector } from "react-redux";
// import { fetchTemplateById } from "../../features/template/templateActions";

// export default function Create() {
//   const query = new URLSearchParams(useLocation().search);
//   const templateId = query.get("template");

//   const dispatch = useDispatch();
//   const { current: templateData, loading, error } = useSelector((state) => state.template);

//   const [Component, setComponent] = useState(null);
//   const [formData, setFormData] = useState({});

//   useEffect(() => {
//     const selected = templateMap[templateId];
//     if (selected) {
//       selected.import().then((mod) => setComponent(() => mod.default));
//       dispatch(fetchTemplateById(templateId));
//     } else {
//       setComponent(null);
//     }
//   }, [templateId]);
//   const handleChange = (fieldName, value) => {
//     setFormData((prev) => ({ ...prev, [fieldName]: value }));
//   };

//   return(
//     <div className="flex w-full h-screen">
//       {loading && <p>Loading template...</p>}
//       {error && <p>Error: {error}</p>}
//       <FormSection formData={formData} onChange={handleChange}/>
//       <div className="w-2/3 p-4">
//       <PreviewSection Component={Component} data={formData} />
//       </div>
//     </div>
//   );
// }

import React, { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";

import { templateMap } from "../config/templateConfig";
import FormSection from "../components/Form/FormSection";
import PreviewSection from "../components/Template/PreviewSection";
import { fetchTemplateById } from "../../features/template/templateActions";

export default function Create() {
  const query = new URLSearchParams(useLocation().search);
  const templateId = query.get("template");

  const dispatch = useDispatch();
  const { current: templateData, loading, error } = useSelector((state) => state.template);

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

  if (!templateId) return <p className="p-4">Invalid or missing template ID.</p>;
  if (loading) return <p className="p-4">Loading template...</p>;
  if (error) return <p className="p-4 text-red-600">Error: {error}</p>;
  return (
    <div className="flex w-full h-screen">
      {/* Left Form Section (30% width) */}
      <div className="w-1/3 h-full bg-white border-r border-gray-200 p-6 overflow-y-auto">
        <FormSection formData={formData} onChange={handleChange} />
      </div>
      {/* Right Portfolio Preview Section (70% width) */}
      <div className="w-2/3 h-full overflow-y-auto p-4 bg-gray-50">
        <PreviewSection Component={Component} data={formData} />
      </div>
    </div>
  );
}
