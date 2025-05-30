import React from "react";
import { motion } from "framer-motion";
import { useMediaQuery } from "react-responsive";
import {
  FaRocket,
  FaPaintBrush,
  FaMobileAlt,
  FaGlobe,
  FaChartLine,
  FaMagic,
} from "react-icons/fa";
import { IoMdRocket } from "react-icons/io";
import { RiShieldCheckFill } from "react-icons/ri";

const features = [
  {
    id: 1,
    title: "Instant Setup",
    description:
      "Launch your portfolio in minutes with our intuitive editor - no technical skills needed!",
    icon: <IoMdRocket className="text-4xl" />,
    color: "text-cyan-400",
    bg: "bg-cyan-500/10",
  },
  {
    id: 2,
    title: "Customizable Designs",
    description:
      "Tailor every element to match your unique style with our powerful editor.",
    icon: <FaPaintBrush className="text-4xl" />,
    color: "text-purple-400",
    bg: "bg-purple-500/10",
  },
  {
    id: 3,
    title: "Mobile-Perfect",
    description: "Your portfolio looks stunning on every device automatically.",
    icon: <FaMobileAlt className="text-4xl" />,
    color: "text-blue-400",
    bg: "bg-blue-500/10",
  },
  {
    id: 4,
    title: "Global Reach",
    description:
      "Built-in SEO optimization to help you get discovered worldwide.",
    icon: <FaGlobe className="text-4xl" />,
    color: "text-emerald-400",
    bg: "bg-emerald-500/10",
  },
  {
    id: 5,
    title: "Performance Boost",
    description:
      "Lightning-fast loading speeds to impress recruiters and clients.",
    icon: <FaChartLine className="text-4xl" />,
    color: "text-amber-400",
    bg: "bg-amber-500/10",
  },
  {
    id: 6,
    title: "One-Click Magic",
    description:
      "AI-powered suggestions to make your portfolio stand out instantly.",
    icon: <FaMagic className="text-4xl" />,
    color: "text-pink-400",
    bg: "bg-pink-500/10",
  },
];

const Features = ({trustedUser}) => {
  const isMobile = useMediaQuery({ maxWidth: 768 });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.3,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: [0.16, 1, 0.3, 1],
      },
    },
    hover: {
      y: -10,
      transition: {
        duration: 0.3,
        ease: "easeOut",
      },
    },
  };

  return (
    <section className="relative bg-gradient-to-br from-[#0b1120] via-[#112239] to-[#181f2b] py-24 px-4 sm:px-6 lg:px-8 overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden opacity-20">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 rounded-full bg-cyan-500 blur-3xl opacity-30 animate-pulse" />
        <div className="absolute bottom-1/3 right-1/3 w-72 h-72 rounded-full bg-blue-500 blur-3xl opacity-20" />
      </div>

      {/* Section header */}
      <div className="relative z-10 max-w-4xl mx-auto text-center mb-16">
        <motion.h2
          className="text-4xl md:text-5xl font-bold text-white mb-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          Supercharge Your{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-sky-400 to-blue-500 animate-gradient-x">
            Online Presence
          </span>
        </motion.h2>
        <motion.p
          className="text-xl text-gray-300/90 max-w-3xl mx-auto"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.6 }}
        >
          NextLayer gives you everything you need to showcase your work in the
          most impressive way possible.
        </motion.p>
      </div>

      {/* Features grid */}
      <motion.div
        className="relative z-10 max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
        variants={isMobile ? {} : containerVariants}
        initial="hidden"
        animate="visible"
      >
        {features.map((feature) => (
          <motion.div
            key={feature.id}
            className="group relative rounded-xl overflow-hidden p-0.5"
            variants={cardVariants}
            whileHover="hover"
            role="article"
            aria-labelledby={`feature-${feature.id}-title`}
          >
            {/* Gradient border effect */}
            <div
              className={`absolute inset-0 bg-gradient-to-br ${feature.bg} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}
            />

            <div className="h-full bg-gradient-to-br from-gray-900 to-gray-800/90 rounded-xl p-8 backdrop-blur-sm border border-gray-800/50">
              {/* Icon with animated background */}
              <div
                className={`relative w-20 h-20 ${feature.bg} rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300`}
              >
                <div
                  className={`${feature.color} relative z-10 group-hover:scale-110 transition-transform duration-300`}
                >
                  {feature.icon}
                </div>
                <div className="absolute inset-0 rounded-2xl border border-gray-700/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>

              <h3
                id={`feature-${feature.id}-title`}
                className={`text-xl font-bold text-white mb-3 group-hover:${feature.color} transition-colors`}
              >
                {feature.title}
              </h3>
              <p className="text-gray-300 text-sm leading-relaxed">
                {feature.description}
              </p>

              {/* Animated underline */}
              <div
                className={`mt-4 w-16 h-0.5 ${feature.bg} mx-auto opacity-0 group-hover:opacity-100 transition-opacity duration-300`}
              />
            </div>
          </motion.div>
        ))}
      </motion.div>

      {/* Trust badge */}
      <motion.div
        className="relative z-10 mt-16 mx-auto text-center max-w-xs bg-white/10 backdrop-blur-md rounded-3xl py-3 px-8 text-cyan-300 font-semibold text-sm tracking-wide shadow-glass flex items-center justify-center gap-2"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8, duration: 0.6 }}
      >
        <RiShieldCheckFill className="text-lg" />
        Trusted by {trustedUser}+ professionals
      </motion.div>
    </section>
  );
};

export default Features;
