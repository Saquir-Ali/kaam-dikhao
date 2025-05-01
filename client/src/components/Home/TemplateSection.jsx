import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { useMediaQuery } from "react-responsive";
import TemplateCard from "../Template/TemplateCard";

const TemplateSection = ({ loading, error, data }) => {
  const isMobile = useMediaQuery({ maxWidth: 768 });
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.15 } },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 bg-transparent">
      <h2 className="text-4xl font-bold text-center text-white mb-12">
        Discover Your{" "}
        <span className="bg-gradient-to-r from-cyan-400 via-purple-400 to-blue-500 bg-clip-text text-transparent">
          Neon Style
        </span>
      </h2>
      {loading ? (
        <p className="text-center text-lg text-gray-200">
          Loading templates...
        </p>
      ) : error ? (
        <p className="text-center text-red-500">Error: {error}</p>
      ) : (
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={isMobile ? {} : containerVariants}
          initial={isMobile ? {} : "hidden"}
          whileInView={isMobile ? {} : "visible"}
          viewport={{ once: true }}
        >
          {Array.isArray(data) &&
            data.slice(0, 6).map((template) => (
              <motion.div
                key={template._id}
                variants={isMobile ? {} : cardVariants}
              >
                <TemplateCard template={template} />
              </motion.div>
            ))}
        </motion.div>
      )}
      <div className="text-center mt-12">
        <Link to="/templates">
          <button className="template-btn px-6 py-3 text-lg backdrop-blur-md text-white rounded-md border border-cyan-400/40 shadow-lg transition-all duration-300 hover:shadow-cyan-400/50">
            Explore All Templates
          </button>
        </Link>
      </div>
    </section>
  );
};

export default TemplateSection;
