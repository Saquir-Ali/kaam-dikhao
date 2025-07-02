import { motion } from "framer-motion";

const ColorfulBackground = () => {
  // Simplified animation variants with smoother movements
  const blobVariants = {
    float: {
      y: ["0%", "-10%", "0%"],
      x: ["0%", "5%", "0%"],
      scale: [1, 1.05, 1],
      transition: {
        duration: 12,
        repeat: Infinity,
        repeatType: "loop",
        ease: "easeInOut",
      },
    },
    floatReverse: {
      y: ["0%", "8%", "0%"],
      x: ["0%", "-5%", "0%"],
      scale: [1, 1.05, 1],
      transition: {
        duration: 14,
        repeat: Infinity,
        repeatType: "loop",
        ease: "easeInOut",
        delay: 2,
      },
    },
  };

  return (
    <div className="absolute md:fixed inset-0 h-full min-h-screen overflow-hidden z-0 pointer-events-none">
      {/* Minimal gradient background with smooth pastel transitions */}
      <motion.div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(145deg, #e0f7fa 0%, #f3e5f5 50%, #e1bee7 100%)",
        }}
        animate={{
          background: [
            "linear-gradient(145deg, #e0f7fa 0%, #f3e5f5 50%, #e1bee7 100%)",
            "linear-gradient(145deg, #f3e5f5 0%, #e1bee7 50%, #e0f7fa 100%)",
            "linear-gradient(145deg, #e1bee7 0%, #e0f7fa 50%, #f3e5f5 100%)",
          ],
        }}
        transition={{
          duration: 25,
          repeat: Infinity,
          repeatType: "loop",
          ease: "easeInOut",
        }}
      />

      {/* Reduced number of animated blobs with softer colors */}
      <motion.div
        className="absolute top-1/4 -left-8 w-72 h-72 rounded-[40%] bg-gradient-to-br from-cyan-200/40 to-purple-200/40 blur-3xl"
        variants={blobVariants}
        animate="float"
      />
      <motion.div
        className="absolute bottom-1/3 -right-8 w-80 h-80 rounded-[50%] bg-gradient-to-tl from-pink-200/40 to-blue-200/40 blur-3xl"
        variants={blobVariants}
        animate="floatReverse"
      />

      {/* Subtle geometric pattern with smoother opacity transition */}
      <motion.div
        className="absolute inset-0"
        style={{
          backgroundImage: `
            radial-gradient(circle at 2px 2px, rgba(255, 255, 255, 0.2) 2px, transparent 2px)
          `,
          backgroundSize: "40px 40px",
        }}
        animate={{ opacity: [0.1, 0.2, 0.1] }}
        transition={{
          duration: 10,
          repeat: Infinity,
          repeatType: "mirror",
          ease: "easeInOut",
        }}
      />
    </div>
  );
};

export default ColorfulBackground;
