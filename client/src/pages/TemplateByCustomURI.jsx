import { useParams } from "react-router-dom";
import { useEffect, useState, Suspense } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchTemplateBySlug } from "../../features/template/templateActions";
import { templateMap } from "../config/templateConfig";

export default function TemplateByCustomURI() {
  const { slug } = useParams();
  const dispatch = useDispatch();
  const [Component, setComponent] = useState(null);

  const { current: templateData, loading, error } = useSelector((state) => state.template);

  useEffect(() => {
    dispatch(fetchTemplateBySlug(slug));
  }, [slug, dispatch]);

  useEffect(() => {
    if (templateData) {
      const templateId = "1"; // Replace this with templateData.templateId if available
      const selected = templateMap[templateId];
      if (selected) {
        selected.import().then((mod) => {
          setComponent(() => mod.default);
        });
      }
    }
  }, [templateData]);

  return (
    <div className="p-4">
      {loading && <p>Loading template...</p>}
      {error && <p>Error: {error}</p>}
      <Suspense fallback={<p>Loading component...</p>}>
        {Component && templateData ? <Component data={templateData.data} /> : null}
      </Suspense>
    </div>
  );
}
