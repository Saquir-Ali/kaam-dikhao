// import React, { lazy, useEffect, useState } from "react";
// import { useLocation } from "react-router-dom";
// import { useDispatch, useSelector } from "react-redux";

// import { templateMap } from "../config/templateConfig";
// import FormSection from "../components/Form/FormSection";
// // import PreviewSection from "../components/Template/PreviewSection";
// const PreviewSection = lazy(() =>
//   import("../components/Template/PreviewSection")
// );

// import { fetchTemplateById } from "../../features/template/templateActions";
// import { parseSubmissionFieldValues } from "../../utils/parseFieldValues.js";

// export default function Create() {
//   const dispatch = useDispatch();
//   const query = new URLSearchParams(useLocation().search);
//   const templateId = query.get("template");

//   const { template, submission } = useSelector((state) => state);
//   const { current: templateData, loading, error } = template;

//   const { userSubmissions } = submission;
//   const userSubmittedValues = parseSubmissionFieldValues(
//     userSubmissions,
//     templateId
//   );
//   const [Component, setComponent] = useState(null);
//   const [formData, setFormData] = useState({});

//   useEffect(() => {
//     if (!templateId) {
//       setComponent(null);
//       return;
//     }

//     const selected = templateMap[templateId];
//     if (selected) {
//       selected.import().then((mod) => setComponent(() => mod.default));
//       dispatch(fetchTemplateById(templateId));
//     } else {
//       setComponent(null);
//     }
//   }, [templateId, dispatch]);

//   const handleChange = (fieldName, value) => {
//     setFormData((prev) => ({ ...prev, [fieldName]: value }));
//   };

//   if (!templateId)
//     return <p className="p-4">Invalid or missing template ID.</p>;
//   if (loading) return <p className="p-4">Loading template...</p>;
//   if (error) return <p className="p-4 text-red-600">Error: {error}</p>;
//   return (
//     <div className="flex w-full h-screen bg-gray-50">
//       {/* Left Form Section (30% width) */}
//       <div className="w-1/3 h-full bg-white border-r border-gray-200 p-2 overflow-y-auto z-40">
//         <FormSection formData={formData} onChange={handleChange} />
//       </div>
//       {/* Right Portfolio Preview Section (70% width) */}
//       <div className="w-2/3 h-full relative overflow-y-auto bg-gray-50">
//         <div className="min-h-full w-full">
//           <PreviewSection
//             Component={Component}
//             data={{ ...userSubmittedValues, ...formData }}
//           />
//         </div>
//       </div>
//     </div>
//   );
// }

import React, { lazy, useEffect, useState, Suspense } from "react";
import { useLocation } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";

import { templateMap } from "../config/templateConfig";
import FormSection from "../components/Form/FormSection";
const PreviewSection = lazy(() =>
  import("../components/Template/PreviewSection")
);

import { fetchTemplateById } from "../../features/template/templateActions";
import { parseSubmissionFieldValues } from "../../utils/parseFieldValues.js";
import MiniLoader from "../components/Common/MiniLoader";

export default function Create() {
  const dispatch = useDispatch();
  const query = new URLSearchParams(useLocation().search);
  const templateId = query.get("template");

  // Tab state with localStorage persistence
  const [activeTab, setActiveTab] = useState(() => {
    return localStorage.getItem("lastActiveTab") || "form";
  });

  // Existing states and selectors
  const { template, submission } = useSelector((state) => state);
  const { current: templateData, loading, error } = template;
  const { userSubmissions } = submission;

  const [Component, setComponent] = useState(null);
  const [formData, setFormData] = useState({});

  // Persist tab state to localStorage
  useEffect(() => {
    localStorage.setItem("lastActiveTab", activeTab);
  }, [activeTab]);

  // Parse user submissions
  const userSubmittedValues = parseSubmissionFieldValues(
    userSubmissions,
    templateId
  );

  // Fetch template on mount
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

  // Error states
  if (!templateId)
    return <p className="p-4">Invalid or missing template ID.</p>;
  if (loading) return <MiniLoader />;
  if (error) return <p className="p-4 text-red-600">Error: {error}</p>;

  return (
    <div className="block md:flex w-full h-screen overflow-hidden bg-gray-50">
      {/* Mobile tabs with accessibility attributes */}
      <div className="md:hidden flex border-b border-gray-300" role="tablist">
         {" "}
        <button
          role="tab"
          aria-selected={activeTab === "form"}
          aria-controls="form-section"
          className={`flex-1 py-2 text-sm transition-all ${
            activeTab === "form"
              ? "bg-white text-blue-600 font-semibold border-b-2 border-blue-600"
              : "bg-gray-100 text-gray-600"
          }`}
          onClick={() => setActiveTab("form")}
        >
              Form  {" "}
        </button>
         {" "}
        <button
          role="tab"
          aria-selected={activeTab === "preview"}
          aria-controls="preview-section"
          className={`flex-1 py-2 text-sm transition-all ${
            activeTab === "preview"
              ? "bg-white text-blue-600 font-semibold border-b-2 border-blue-600"
              : "bg-gray-100 text-gray-600"
          }`}
          onClick={() => setActiveTab("preview")}
        >
              Preview  {" "}
        </button>
      </div>

      {/* Left Form Section */}
      <div
        id="form-section"
        role="tabpanel"
        className={`${
          activeTab === "form" ? "block" : "hidden"
        } md:block w-full md:w-1/3 h-full bg-white border-r border-gray-200 p-2 md:p-4 overflow-y-auto z-40`}
      >
        <FormSection formData={formData} onChange={handleChange} />
      </div>

      {/* Right Portfolio Preview Section */}
      <div
        id="preview-section"
        role="tabpanel"
        className={`${
          activeTab === "preview" ? "block" : "hidden"
        } md:block w-full md:w-2/3 h-full relative overflow-y-auto bg-gray-50`}
      >
        <div className="min-h-full w-full">
          <Suspense fallback={<MiniLoader />}>
            {Component && (
              <PreviewSection
                Component={Component}
                data={{ ...userSubmittedValues, ...formData }}
              />
            )}
          </Suspense>
        </div>
      </div>
    </div>
  );
}
