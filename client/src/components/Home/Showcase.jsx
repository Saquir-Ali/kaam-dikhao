import React from "react";
import { motion } from "framer-motion";
import { useMediaQuery } from "react-responsive";
import { Link } from "react-router-dom";

const Showcase = ({ loading, error, data }) => {
  const isMobile = useMediaQuery({ maxWidth: 768 });
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.2 } },
  };
  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  return (
    <section className="relative bg-gradient-to-br from-gray-950 via-purple-950 to-blue-950 py-20 px-4 sm:px-6 lg:px-8">
      <h2 className="text-4xl font-bold text-center text-white mb-12">
        Discover{" "}
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-gray-100 to-gray-300">
          Our Templates
        </span>
      </h2>
      {loading ? (
        <p className="text-center text-lg text-gray-300">
          Loading templates...
        </p>
      ) : error ? (
        <p className="text-center text-red-500">Error: {error}</p>
      ) : (
        <motion.div
          className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={isMobile ? {} : containerVariants}
          initial="hidden"
          animate="visible"
        >
          {Array.isArray(data) &&
            data.slice(0, 6).map((template) => (
              <motion.div
                key={template._id}
                className="glass-card rounded-xl p-6 text-center"
                variants={cardVariants}
                whileHover={{ scale: 1.03 }}
                role="article"
                aria-labelledby={`template-${template._id}-title`}
              >
                <img
                  src={template.previewUrl?.secure_url}
                  alt={template.name}
                  className="w-full h-48 object-cover rounded-lg mb-4"
                  loading="lazy"
                />
                <h3
                  id={`template-${template._id}-title`}
                  className="text-lg font-semibold text-white mb-2"
                >
                  {template.name}
                </h3>
                <p className="text-sm text-gray-300 mb-4">
                  {template.description}
                </p>
                <div className="flex justify-center gap-4">
                  <Link to={`/preview/${template.templateId}`}>
                    <button className="glass-btn px-4 py-2 text-sm">
                      Preview
                    </button>
                  </Link>
                  <Link to={`/create?template=${template.templateId}`}>
                    <button className="glass-btn px-4 py-2 text-sm">
                      Use Template
                    </button>
                  </Link>
                </div>
              </motion.div>
            ))}
        </motion.div>
      )}
    </section>
  );
};

export default Showcase;
