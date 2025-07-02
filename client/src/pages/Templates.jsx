import { useEffect, useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchAllTemplate } from "../../features/template/templateActions";
import TemplateCard from "../components/Template/TemplateCard";
import ParticleBackground from "../data/templates/template4/src/components/ParticleBackground";
import MiniLoader from "../components/Common/MiniLoader";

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
    <div className="relative min-h-screen bg-gradient-to-br from-[#0b1120] via-[#112239] to-[#181f2b] overflow-hidden">
      <ParticleBackground particleDensity={60} />
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent z-0" />
      
      <div className="relative z-10 py-16 px-4 sm:px-6 lg:px-8 text-white min-h-screen">
        <h2 className="text-4xl font-bold text-center text-white mb-12">
          Browse Templates
        </h2>

        {loading ? (
          <MiniLoader />
        ) : error ? (
          <p className="text-center text-red-400">Error: {error}</p>
        ) : all.length === 0 ? (
          <p className="text-center text-gray-400">No templates available.</p>
        ) : (
          <>
            {freeTemplates.length > 0 && (
              <>
                <h3 className="text-2xl font-semibold text-cyan-300 mb-6">
                  🆓 Free Templates
                </h3>
                <TemplateList templates={freeTemplates} />
              </>
            )}

            {paidTemplates.length > 0 && (
              <>
                <h3 className="text-2xl font-semibold text-yellow-400 mt-12 mb-6">
                  💰 Premium Templates
                </h3>
                <TemplateList templates={paidTemplates} />
              </>
            )}
          </>
        )}
      </div>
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
