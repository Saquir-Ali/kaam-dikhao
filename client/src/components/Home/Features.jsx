import React from "react";
import { motion } from "framer-motion";
import { useMediaQuery } from "react-responsive";
import { FaRocket, FaPaintBrush, FaMobileAlt } from "react-icons/fa";

const features = [
  {
    id: 1,
    title: "Instant Setup",
    description: "Launch your portfolio in minutes with our intuitive editor.",
    icon: <FaRocket className="text-3xl text-white" />,
  },
  {
    id: 2,
    title: "Customizable Designs",
    description: "Tailor templates to match your unique style.",
    icon: <FaPaintBrush className="text-3xl text-white" />,
  },
  {
    id: 3,
    title: "Mobile-Friendly",
    description: "Your portfolio shines on any device.",
    icon: <FaMobileAlt className="text-3xl text-white" />,
  },
];

const Features = () => {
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
        Why Choose{" "}
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-gray-100 to-gray-300">
          Kaam Dikhao
        </span>
      </h2>
      <motion.div
        className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
        variants={isMobile ? {} : containerVariants}
        initial="hidden"
        animate="visible"
      >
        {features.map((feature) => (
          <motion.div
            key={feature.id}
            className="glass-card rounded-xl p-6 text-center"
            variants={cardVariants}
            whileHover={{ scale: 1.03 }}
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
            <p className="text-sm text-gray-200">{feature.description}</p>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
};

export default Features;
