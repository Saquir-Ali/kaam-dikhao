import React from "react";
import { motion } from "framer-motion";
import { useMediaQuery } from "react-responsive";
import { FaStar, FaEdit, FaShare } from "react-icons/fa";

const HowItWorks = () => {
  const isMobile = useMediaQuery({ maxWidth: 768 });
  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  return (
    <section className="bg-transparent py-16 px-6">
      <h2 className="text-4xl font-bold text-center text-white mb-12">
        Create in 3 Cosmic Steps
      </h2>
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
        {[
          {
            step: 1,
            icon: <FaStar />,
            title: "Choose a Template",
            text: "Pick from our galaxy of sleek portfolio designs.",
          },
          {
            step: 2,
            icon: <FaEdit />,
            title: "Personalize It",
            text: "Customize with our intuitive, no-code editor.",
          },
          {
            step: 3,
            icon: <FaShare />,
            title: "Share Instantly",
            text: "Launch your portfolio with a unique link.",
          },
        ].map((item, index) => (
          <motion.div
            key={index}
            className="how-card backdrop-blur-md bg-gray-900/50 border border-gray-800 rounded-xl p-6 shadow-sm hover:shadow-cyan-400/30 transition-all duration-300 text-center"
            variants={isMobile ? {} : cardVariants}
            initial={isMobile ? {} : "hidden"}
            whileInView={isMobile ? {} : "visible"}
            viewport={{ once: true }}
          >
            <div className="step-number">{item.icon}</div>
            <h3 className="step-title">{item.title}</h3>
            <p className="step-text">{item.text}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default HowItWorks;
