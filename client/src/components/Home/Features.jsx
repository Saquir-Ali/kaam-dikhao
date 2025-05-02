import React from "react";
import { motion } from "framer-motion";
import { useMediaQuery } from "react-responsive";
import { FaRocket, FaPaintBrush, FaClock } from "react-icons/fa";

// Mock feature data
const features = [
  {
    id: 1,
    title: "Fast Setup",
    description: "Launch your portfolio in minutes with our intuitive editor.",
    icon: <FaRocket className="text-3xl text-white" />,
  },
  {
    id: 2,
    title: "Customizable Templates",
    description: "Tailor designs to fit your unique style and brand.",
    icon: <FaPaintBrush className="text-3xl text-white" />,
  },
  {
    id: 3,
    title: "Responsive Design",
    description: "Look stunning on any device, from mobile to desktop.",
    icon: <FaClock className="text-3xl text-white" />,
  },
];

const Features = () => {
  const isMobile = useMediaQuery({ maxWidth: 768 });
  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 bg-transparent">
      <h2 className="text-4xl font-bold text-center text-white mb-12">
        Why Choose{" "}
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-gray-100 to-gray-300">
          Kaam Dikhao
        </span>
      </h2>
      <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {features.map((feature) => (
          <motion.div
            key={feature.id}
            className="how-card backdrop-blur-md bg-gray-900/50 border border-gray-800 rounded-xl p-6 shadow-sm hover:shadow-cyan-400/30 transition-all duration-300 text-center"
            variants={isMobile ? {} : cardVariants}
            initial={isMobile ? {} : "hidden"}
            whileInView={isMobile ? {} : "visible"}
            viewport={{ once: true }}
            role="article"
            aria-labelledby={`feature-${feature.id}-title`}
          >
            <div className="mb-4">{feature.icon}</div>
            <h3
              id={`feature-${feature.id}-title`}
              className="text-lg font-semibold text-white mb-2"
            >
              {feature.title}
            </h3>
            <p className="text-gray-200 text-sm">{feature.description}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Features;
