import React from "react";
import { motion } from "framer-motion";
import { useMediaQuery } from "react-responsive";
import ParticleBackground from "../../../data/templates/template4/src/components/ParticleBackground";

const CTA = () => {
  const isMobile = useMediaQuery({ maxWidth: 768 });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
        delayChildren: 0.2,
      },
    },
  };

  const childVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: [0.16, 1, 0.3, 1],
      },
    },
  };

  const buttonVariants = {
    hover: {
      scale: 1.05,
      boxShadow: "0 0 30px rgba(34, 211, 238, 0.5)",
      transition: {
        duration: 0.3,
        ease: "easeOut",
      },
    },
    tap: {
      scale: 0.98,
    },
  };

  return (
    <section className="relative min-h-[50vh] bg-gradient-to-br from-[#0b1120] via-[#112239] to-[#181f2b] overflow-hidden flex items-center justify-center">
      <ParticleBackground />
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent z-0" />

      <motion.div
        className="relative z-10 max-w-4xl mx-auto text-center px-6 py-16"
        variants={isMobile ? {} : containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.h2
          className="text-4xl md:text-5xl font-bold text-white mb-6 leading-tight"
          variants={childVariants}
        >
          Ready to Showcase Your{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-sky-400 to-blue-500 animate-gradient-x">
            Best Work?
          </span>
        </motion.h2>

        <motion.p
          className="text-xl text-gray-300/90 max-w-2xl mx-auto mb-10"
          variants={childVariants}
        >
          Join thousands of professionals who launched their dream portfolios
          with NextLayer
        </motion.p>

        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <motion.a
            href="/templates"
            className="cta-btn-primary px-8 py-4 text-lg font-semibold rounded-xl"
            variants={childVariants}
            whileHover="hover"
            whileTap="tap"
          >
            Start Building Now
            <span className="ml-2">→</span>
          </motion.a>

          <motion.a
            href="/templates"
            className="cta-btn-secondary px-8 py-4 text-lg font-semibold rounded-xl"
            variants={childVariants}
            whileHover="hover"
            whileTap="tap"
          >
            Browse Templates
          </motion.a>
        </div>

        {/* <motion.div
          className="mt-8 text-sm text-gray-400"
          variants={childVariants}
        >
          No credit card required • 30-day satisfaction guarantee
        </motion.div> */}
      </motion.div>
    </section>
  );
};

export default CTA;
