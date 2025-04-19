//Logic for dynamic rendering folio and preview one

import React, { useEffect, useState, Suspense } from "react";
import { useLocation } from "react-router-dom";
import { templateMap } from "../config/templateConfig"; // We'll define this next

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

  return (
    <div className="p-4">
      <Suspense fallback={<p>Loading template...</p>}>
        {Component ? (
          <Component />
        ) : (
          <p className="text-red-500">Template not found.</p>
        )}
      </Suspense>
    </div>
  );
}

// import React from 'react'

// const Create = () => {
//   return (
//     <div>
//       <h1>Working</h1>
//     </div>
//   )
// }

// export default Create
