import { motion } from "framer-motion";
import { FiChevronDown } from "react-icons/fi";

const Hero6 = ({ name, title, bio }) => {
  // Responsive circuit board pattern
  const CircuitBackground = () => (
    <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-[3%] md:opacity-5">
      <svg
        className="absolute inset-0 w-full h-full"
        preserveAspectRatio="xMidYMid slice"
      >
        <pattern
          id="circuit-pattern"
          width="30" // Tighter pattern on mobile
          height="30"
          patternUnits="userSpaceOnUse"
        >
          <circle cx="15" cy="15" r="0.5" fill="#22d3ee" /> {/* Smaller dots */}
          <path
            d="M15 0V15M0 15H15"
            stroke="#22d3ee"
            strokeWidth="0.3" // Thinner lines
            strokeDasharray="1 1" // Simpler pattern
          />
        </pattern>
        <rect width="100%" height="100%" fill="url(#circuit-pattern)" />
      </svg>
    </div>
  );

  // Simplified floating shapes for mobile
  const TechShapes = () => (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      <motion.div
        className="hidden sm:block absolute top-1/4 left-1/4 w-20 h-20 md:w-32 md:h-32 rounded-full border border-cyan-500/10"
        animate={{
          y: [0, -10, 0],
          rotate: [0, 3, 0],
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
          repeatType: "reverse",
        }}
      />
    </div>
  );

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gray-950 px-4" // Added px-4 for mobile padding
    >
      <CircuitBackground />
      <TechShapes />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 text-center relative z-10">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ staggerChildren: 0.1 }} // Faster stagger on mobile
        >
          {/* Name with responsive sizing */}
          <motion.div
            className="relative inline-block"
            initial={{ opacity: 0, y: -10 }} // Reduced motion for mobile
            animate={{ opacity: 1, y: 0 }}
          >
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold mb-2 sm:mb-4 text-white leading-tight">
              {name.split("").map((letter, i) => (
                <motion.span
                  key={i}
                  className="inline-block hover:text-cyan-400"
                  initial={{ y: 10, opacity: 0 }} // Reduced movement
                  animate={{ y: 0, opacity: 1 }}
                  transition={{
                    delay: i * 0.03, // Faster typing effect
                    type: "spring",
                    stiffness: 500,
                    damping: 10,
                  }}
                >
                  {letter === " " ? "\u00A0" : letter}
                </motion.span>
              ))}
            </h1>
            <motion.div
              className="absolute -bottom-1 sm:-bottom-2 left-0 right-0 h-0.5 bg-cyan-400"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ delay: 0.6, duration: 0.6 }} // Faster animation
            />
          </motion.div>

          {/* Title with responsive sizing */}
          <motion.div
            className="inline-block mt-6 sm:mt-8 md:mt-12 relative"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }} // Faster appearance
          >
            <div className="absolute -left-3 sm:-left-4 top-1/2 w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-cyan-400"></div>
            <h2 className="text-lg sm:text-xl md:text-2xl font-medium text-gray-300 px-4 sm:px-6 py-1 sm:py-2">
              {title}
            </h2>
            <div className="absolute -right-3 sm:-right-4 top-1/2 w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-cyan-400"></div>
          </motion.div>

          {/* Bio text with responsive sizing */}
          <motion.p
            className="text-base sm:text-lg md:text-xl text-gray-400 max-w-md sm:max-w-xl md:max-w-2xl mx-auto mt-6 sm:mt-8 md:mt-12 leading-relaxed"
            initial={{ opacity: 0, y: 10 }} // Reduced movement
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.5 }} // Faster animation
          >
            {bio}
          </motion.p>

          {/* Responsive CTA button */}
          <motion.div
            className="mt-8 sm:mt-10 md:mt-12"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1, duration: 0.5 }}
          >
            <motion.a
              href="#projects"
              className="relative inline-flex items-center px-6 py-3 sm:px-8 sm:py-4 text-sm sm:text-base"
              whileHover={{ y: -3 }} // Reduced hover effect
              whileTap={{ scale: 0.97 }}
            >
              <span className="absolute inset-0 bg-cyan-500/10 border border-cyan-400/20 rounded-lg group-hover:bg-cyan-500/15 transition-all"></span>
              <span className="relative z-10 flex items-center gap-1.5 sm:gap-2 text-white font-medium tracking-wide">
                <span>Explore My Work</span>
                <FiChevronDown className="transform group-hover:translate-y-0.5 transition-transform text-sm sm:text-base" />
              </span>
            </motion.a>
          </motion.div>
        </motion.div>

        {/* Simplified scroll indicator for mobile */}
        <motion.div
          className="absolute top-110 left-1/2 transform -translate-x-1/2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
        >
          <div className="flex flex-col items-center">
            <motion.div
              animate={{
                y: [0, 8, 0],
                opacity: [0.6, 1, 0.6],
              }}
              transition={{
                repeat: Infinity,
                duration: 1.8, // Faster animation
                ease: "easeInOut",
              }}
            >
              <FiChevronDown size={20} className="text-cyan-400" />
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero6;
