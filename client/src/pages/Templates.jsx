import { useEffect, useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchAllTemplate } from "../../features/template/templateActions";
import TemplateCard from "../components/Template/TemplateCard";

export default function Templates() {
  const dispatch = useDispatch();
  const { all = [], loading, error } = useSelector((state) => state.template);

  useEffect(() => {
    dispatch(fetchAllTemplate());
  }, [dispatch]);

  const { freeTemplates, paidTemplates } = useMemo(() => {
    return {
      freeTemplates: all.filter((t) => t.price === 0),
      paidTemplates: all.filter((t) => t.price > 0),
    };
  }, [all]);

  return (
    <div className="py-16 px-4 sm:px-6 lg:px-8 bg-white min-h-screen">
      <h2 className="text-4xl font-bold text-center text-slate-800 mb-12">
        Browse Templates
      </h2>

      {loading ? (
        <p className="text-center text-lg">Loading templates...</p>
      ) : error ? (
        <p className="text-center text-red-500">Error: {error}</p>
      ) : all.length === 0 ? (
        <p className="text-center text-gray-600">No templates available.</p>
      ) : (
        <>
          {freeTemplates.length > 0 && (
            <>
              <h3 className="text-2xl font-semibold text-slate-700 mb-6">
                🆓 Free Templates
              </h3>
              <TemplateList templates={freeTemplates} />
            </>
          )}

          {paidTemplates.length > 0 && (
            <>
              <h3 className="text-2xl font-semibold text-slate-700 mt-12 mb-6">
                💰 Premium Templates
              </h3>
              <TemplateList templates={paidTemplates} />
            </>
          )}
        </>
      )}
    </div>
  );
}

// Reusable Template List component
const TemplateList = ({ templates }) => (
  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
    {templates.map((template) => (
      <TemplateCard key={template._id} template={template} />
    ))}
  </div>
);
