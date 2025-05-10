import React from "react";
import { motion } from "framer-motion";

const Loader = ({ fullScreen = true }) => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const dotVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: [0.16, 1, 0.3, 1],
        repeat: Infinity,
        repeatType: "reverse",
        repeatDelay: 0.4,
      },
    },
  };

  return (
    <div
      className={`flex items-center justify-center ${
        fullScreen ? "h-screen w-full" : "h-full w-full"
      }`}
    >
      <motion.div
        className="flex flex-col items-center justify-center gap-6"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Animated Logo/Brand */}
        <div className="relative">
          <motion.div
            className="text-3xl font-extrabold bg-gradient-to-r from-cyan-400 via-blue-400 to-sky-500 bg-clip-text text-transparent"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, ease: "backOut" }}
          >
            Kaam Dikhao
          </motion.div>
          <motion.div
            className="absolute inset-0 rounded-full bg-cyan-400 blur-xl opacity-20"
            initial={{ scale: 0.8 }}
            animate={{ scale: 1.2 }}
            transition={{
              duration: 1.5,
              ease: "easeInOut",
              repeat: Infinity,
              repeatType: "reverse",
            }}
          />
        </div>

        {/* Loading dots */}
        <div className="flex items-center justify-center gap-3">
          {[...Array(3)].map((_, i) => (
            <motion.div
              key={i}
              className="w-3 h-3 rounded-full bg-gradient-to-r from-cyan-400 to-blue-500"
              variants={dotVariants}
              custom={i}
            />
          ))}
        </div>

        {/* Optional status text */}
        <motion.p
          className="text-gray-400 text-sm mt-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          Crafting your experience...
        </motion.p>
      </motion.div>
    </div>
  );
};

export default Loader;
