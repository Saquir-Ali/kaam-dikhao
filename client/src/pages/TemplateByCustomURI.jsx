import { useParams } from "react-router-dom";
import { useEffect, useState, Suspense, lazy } from "react";
import { useDispatch, useSelector } from "react-redux";

import { fetchTemplateBySlug } from "../../features/template/templateActions";
import { templateMap } from "../config/templateConfig";
const PortfolioExpiredCard = lazy(() => import("../components/Error/PortfolioExpiredCard"));

export default function TemplateByCustomURI() {
  const { slug } = useParams();
  const dispatch = useDispatch();
  const [Component, setComponent] = useState(null);

  const { current: templateData, loading, error } = useSelector((state) => state.template);

  useEffect(() => {
    if (slug) {
      dispatch(fetchTemplateBySlug(slug));
    }
  }, [slug, dispatch]);

  useEffect(() => {
    if (templateData?.template) {
      const selected = templateMap[templateData.template];
      if (selected) {
        selected.import().then((mod) => {
          setComponent(() => mod.default);
        });
      }
    }
  }, [templateData]);

  if (!slug) return <p className="p-4 text-red-600">Invalid URL: missing slug.</p>;
  if (loading) return <p className="p-4">Loading template...</p>;
if (error) {
  return (
    <Suspense fallback={<div className="text-center text-white mt-10">Loading...</div>}>
      <PortfolioExpiredCard error={error} />
    </Suspense>
  );
}
  return (
    <div className="p-4">
      <Suspense fallback={<p>Loading component...</p>}>
        {Component && templateData ? (
          <Component data={templateData.data} />
        ) : (
          <p>No template found.</p>
        )}
      </Suspense>
    </div>
  );
}
