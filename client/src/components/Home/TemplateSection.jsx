import React from "react";
import { Link } from "react-router-dom";
import TemplateCard from "../Template/TemplateCard";

const TemplateSection = ({ loading, error, data }) => {
  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
      <h2 className="text-4xl font-bold text-center text-slate-800 mb-12">
        Choose Your{" "}
        <span className="bg-gradient-to-r from-cyan-500 to-blue-600 bg-clip-text text-transparent">
          Style
        </span>
      </h2>

      {loading ? (
        <p className="text-center text-lg">Loading templates...</p>
      ) : error ? (
        <p className="text-center text-red-500">Error: {error}</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {Array.isArray(data) &&
            data.map((template) => (
              <TemplateCard key={template._id} template={template} />
            ))}
        </div>
      )}

      <div className="text-center mt-12">
        <Link to="/templates">
          <button className="template-btn">View All Templates</button>
        </Link>
      </div>
    </section>
  );
};

export default TemplateSection;
