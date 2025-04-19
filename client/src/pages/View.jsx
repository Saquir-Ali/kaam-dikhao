//Logic for rendering folio from genrated URI 

import { useParams } from "react-router-dom";
import { useEffect, useState, Suspense } from "react";
import { templateMap } from "../config/templateConfig";

export default function View() {
  const { slug } = useParams();
  const [Component, setComponent] = useState(null);
  const [templateData, setTemplateData] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch(`http://localhost:5000/api/templates/u/${slug}`);
        const json = await res.json(); // ✅ parse JSON
        // const { templateId, data } = json;
        const templateId = '1';
        const {data}=json
        console.log("Fetched data:", json); // ✅ LOG #1

        const selected = templateMap[templateId];
        if (selected) {
          selected.import().then((mod) => {
            console.log("Loaded component:", selected.name); // ✅ LOG #2
            setComponent(() => mod.default);
            setTemplateData(data);
          });
        } else {
          console.error("Invalid template ID:", templateId);
        }
      } catch (error) {
        console.error("Error fetching template:", error);
      }
    };

    fetchData();
  }, [slug]);

  return (
    <div className="p-4">
      <Suspense fallback={<p>Loading template...</p>}>
        {Component && templateData ? (
          <Component data={templateData} />
        ) : (
          <p>Loading...</p>
        )}
      </Suspense>
    </div>
  );
}
