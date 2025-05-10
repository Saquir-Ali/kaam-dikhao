import React from "react";
import { motion } from "framer-motion";
import { useMediaQuery } from "react-responsive";
import { Link } from "react-router-dom";

const Showcase = ({ loading, error, data }) => {
  const isMobile = useMediaQuery({ maxWidth: 768 });
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2, delayChildren: 0.3 },
    },
  };
  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "backOut" },
    },
    hover: {
      y: -8,
      transition: { duration: 0.3 },
    },
  };

  return (
    <section className="relative bg-gradient-to-br from-[#0b1120] via-[#112239] to-[#181f2b] py-24 px-4 sm:px-6 lg:px-8 overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 rounded-full bg-cyan-500 blur-3xl opacity-30 animate-pulse" />
        <div className="absolute bottom-1/3 right-1/3 w-72 h-72 rounded-full bg-blue-500 blur-3xl opacity-20" />
      </div>

      <motion.h2
        className="text-4xl md:text-5xl font-bold text-center text-white mb-16"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        Discover{" "}
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-sky-400 to-blue-500 animate-gradient-x">
          Stunning Templates
        </span>
      </motion.h2>

      {loading ? (
        <motion.p
          className="text-center text-lg text-gray-300"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          Loading templates...
        </motion.p>
      ) : error ? (
        <motion.p
          className="text-center text-red-400"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          Error: {error}
        </motion.p>
      ) : (
        <motion.div
          className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={isMobile ? {} : containerVariants}
          initial="hidden"
          animate="visible"
        >
          {Array.isArray(data) &&
            data.slice(0, 6).map((template) => (
              <motion.div
                key={template._id}
                className="group relative rounded-xl overflow-hidden p-0.5 bg-gradient-to-br from-cyan-500/20 via-blue-500/10 to-sky-500/10 shadow-xl"
                variants={cardVariants}
                whileHover="hover"
                role="article"
                aria-labelledby={`template-${template._id}-title`}
              >
                <div className="h-full bg-gradient-to-br from-gray-900 to-gray-800/90 rounded-xl p-6 backdrop-blur-sm border border-gray-800/50">
                  <div className="relative overflow-hidden rounded-lg mb-6 border border-cyan-900/30">
                    <img
                      src={template.previewUrl?.secure_url}
                      alt={template.name}
                      className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-105"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                      <span className="text-white font-medium">
                        Click to preview
                      </span>
                    </div>
                  </div>
                  <h3
                    id={`template-${template._id}-title`}
                    className="text-xl font-bold text-white mb-3 group-hover:text-cyan-400 transition-colors"
                  >
                    {template.name}
                  </h3>
                  <p className="text-gray-300 mb-6 text-sm leading-relaxed">
                    {template.description}
                  </p>
                  <div className="flex justify-center gap-3">
                    <Link
                      to={`/preview/${template.templateId}`}
                      className="flex-1"
                    >
                      <button className="w-full px-4 py-2.5 text-sm font-medium rounded-lg bg-gradient-to-r from-gray-700/50 to-gray-800/70 border border-gray-700 hover:border-cyan-400/40 text-gray-200 hover:text-white transition-all duration-300 shadow-md hover:shadow-cyan-500/20">
                        Preview
                      </button>
                    </Link>
                    <Link
                      to={`/create?template=${template.templateId}`}
                      className="flex-1"
                    >
                      <button className="w-full px-4 py-2.5 text-sm font-medium rounded-lg bg-gradient-to-r from-cyan-600/90 to-blue-600/90 hover:from-cyan-500 hover:to-blue-500 text-white transition-all duration-300 shadow-md hover:shadow-cyan-500/30">
                        Use Template
                      </button>
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
        </motion.div>
      )}
    </section>
  );
};

export default Showcase;
