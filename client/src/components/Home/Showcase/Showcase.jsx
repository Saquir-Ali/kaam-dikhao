import React from "react";
import { motion } from "framer-motion";
import { useMediaQuery } from "react-responsive";
import TemplateCard from "../../Template/TemplateCard";

const Showcase = ({ loading, error, data }) => {
  const isMobile = useMediaQuery({ maxWidth: 768 });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
        when: "beforeChildren",
      },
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
        <>
          <motion.div
            className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
            variants={isMobile ? {} : containerVariants}
            initial="hidden"
            animate="visible"
          >
            {Array.isArray(data) &&
              data
                .slice(0, 6)
                .map((template) => (
                  <TemplateCard key={template._id} template={template} />
                ))}
          </motion.div>
          <motion.div
            className="relative z-10 mt-16 text-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.6 }}
          >
            <a
              href={`/templates`}
              className="inline-block px-8 py-3 text-lg font-semibold rounded-xl bg-gradient-to-r from-cyan-600/90 to-blue-600/90 hover:from-cyan-500 hover:to-blue-500 text-white transition-all duration-300 shadow-md hover:shadow-cyan-500/30"
            >
              All Templates
            </a>
          </motion.div>
        </>
      )}
    </section>
  );
};

export default Showcase;
