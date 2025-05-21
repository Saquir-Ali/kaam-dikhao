import { motion } from "framer-motion";

export default function PortfolioExpiredCard({ error }) {
  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "backOut",
      },
    },
    hover: {
      y: -4,
      transition: {
        duration: 0.3,
        ease: "easeOut",
      },
    },
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-950 px-4">
      <motion.div
        className="group relative rounded-xl overflow-hidden p-0.5 bg-gradient-to-br from-red-500/20 via-red-400/10 to-red-300/10 shadow-xl max-w-xl w-full"
        variants={cardVariants}
        initial="hidden"
        animate="visible"
        whileHover="hover"
      >
        <div className="absolute inset-0 bg-gradient-to-br from-red-500/30 via-red-400/20 to-red-300/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

        <div className="h-full bg-gradient-to-br from-gray-900 to-gray-800/90 rounded-xl p-6 backdrop-blur-sm border border-red-500/30 text-red-100 text-center space-y-4">
          <h2 className="text-xl font-bold text-red-300">Uh-oh! 😞</h2>
          <p>
            {error === "Portfolio expired or not found"
              ? "This portfolio link has expired or no longer exists."
              : `Error: ${error}`}
          </p>
        </div>
      </motion.div>
    </div>
  );
}
