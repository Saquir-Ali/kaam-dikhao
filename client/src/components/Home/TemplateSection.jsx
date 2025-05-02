import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { useMediaQuery } from "react-responsive";
import TemplateCard from "../Template/TemplateCard";

const TemplateSection = ({ loading, error, data }) => {
  const isMobile = useMediaQuery({ maxWidth: 768 });
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2, delayChildren: 0.3 },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30, scale: 0.95 },
    visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.5 } },
  };

  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 bg-transparent">
      <h2 className="text-4xl font-bold text-center text-white mb-12">
        Discover Your{" "}
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-gray-100 to-gray-300">
          Perfect Style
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
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto"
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
          <motion.button
            className="glass-btn-create px-6 py-3 text-lg text-white rounded-md shadow-lg transition-all duration-300"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            aria-label="Explore all templates"
          >
            Explore All Templates
          </motion.button>
        </Link>
      </div>
    </section>
  );
};

export default TemplateSection;
