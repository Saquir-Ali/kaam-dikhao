import { motion } from "framer-motion";

const ColorfulBackground = () => {
  // Enhanced blob and shape animation variants with dynamic movement
  const blobVariants = {
    float: {
      y: ["0%", "-15%", "5%", "0%"],
      x: ["0%", "10%", "-5%", "0%"],
      scale: [1, 1.1, 1.05, 1],
      rotate: [0, 5, -3, 0],
      transition: {
        duration: 10,
        repeat: Infinity,
        repeatType: "loop",
        ease: "easeInOut",
      },
    },
    floatReverse: {
      y: ["0%", "12%", "-8%", "0%"],
      x: ["0%", "-8%", "5%", "0%"],
      scale: [1, 1.15, 1.1, 1],
      rotate: [0, -4, 2, 0],
      transition: {
        duration: 14,
        repeat: Infinity,
        repeatType: "loop",
        ease: "easeInOut",
        delay: 1.5,
      },
    },
    pulse: {
      y: ["0%", "-10%", "0%"],
      scale: [1, 1.2, 1],
      rotate: [0, 2, 0],
      transition: {
        duration: 12,
        repeat: Infinity,
        repeatType: "mirror",
        ease: "easeInOut",
        delay: 3,
      },
    },
    spin: {
      rotate: [0, 360],
      scale: [1, 1.1, 1],
      transition: {
        duration: 16,
        repeat: Infinity,
        repeatType: "loop",
        ease: "linear",
      },
    },
  };

  return (
    <div className="fixed inset-0 -z-10 overflow-hidden">
      {/* Vibrant gradient background with subtle animation */}
      <motion.div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(145deg, #ff6b6b 0%, #4ecdc4 50%, #45b7d1 100%)",
        }}
        animate={{
          background: [
            "linear-gradient(145deg, #ff6b6b 0%, #4ecdc4 50%, #45b7d1 100%)",
            "linear-gradient(145deg, #45b7d1 0%, #ff6b6b 50%, #4ecdc4 100%)",
            "linear-gradient(145deg, #4ecdc4 0%, #45b7d1 50%, #ff6b6b 100%)",
          ],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          repeatType: "loop",
          ease: "linear",
        }}
      />

      {/* Animated blobs with richer colors and dynamic shapes */}
      <motion.div
        className="absolute top-1/5 -left-16 w-80 h-80 rounded-[40%] bg-gradient-to-br from-pink-400/50 to-purple-400/50 blur-3xl"
        variants={blobVariants}
        animate="float"
      />
      <motion.div
        className="absolute bottom-1/4 -right-12 w-96 h-96 rounded-[50%] bg-gradient-to-tl from-teal-300/50 to-blue-400/50 blur-3xl"
        variants={blobVariants}
        animate="floatReverse"
      />
      <motion.div
        className="absolute top-2/3 left-1/3 w-72 h-72 rounded-[30%] bg-gradient-to-br from-yellow-300/50 to-orange-400/50 blur-3xl"
        variants={blobVariants}
        animate="pulse"
      />
      <motion.div
        className="absolute top-1/3 right-1/5 w-64 h-64 rounded-[45%] bg-gradient-to-tr from-indigo-300/50 to-violet-400/50 blur-3xl"
        variants={blobVariants}
        animate="float"
      />

      {/* Animated geometric shapes */}
      <motion.div
        className="absolute top-1/4 left-1/4 w-24 h-24 bg-gradient-to-br from-pink-400/30 to-purple-400/30"
        style={{ clipPath: "polygon(50% 0%, 0% 100%, 100% 100%)" }} // Triangle
        variants={blobVariants}
        animate="spin"
      />
      <motion.div
        className="absolute bottom-1/3 right-1/4 w-32 h-32 bg-gradient-to-tl from-teal-300/30 to-blue-400/30"
        style={{
          clipPath:
            "polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)",
        }} // Hexagon
        variants={blobVariants}
        animate="pulse"
      />
      <motion.div
        className="absolute top-1/2 left-2/3 w-20 h-20 rounded-full bg-gradient-to-br from-yellow-300/30 to-orange-400/30"
        variants={blobVariants}
        animate="floatReverse"
      />

      {/* Subtle geometric pattern with animated opacity */}
      <motion.div
        className="absolute inset-0"
        style={{
          backgroundImage: `
            radial-gradient(circle at 2px 2px, rgba(255, 255, 255, 0.3) 2px, transparent 2px)
          `,
          backgroundSize: "32px 32px",
        }}
        animate={{ opacity: [0.15, 0.25, 0.15] }}
        transition={{
          duration: 8,
          repeat: Infinity,
          repeatType: "mirror",
          ease: "easeInOut",
        }}
      />
    </div>
  );
};

export default ColorfulBackground;
