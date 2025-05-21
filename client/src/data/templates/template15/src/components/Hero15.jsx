import { motion } from "framer-motion";
import { FiChevronDown } from "react-icons/fi";

const Hero15 = ({ name, title, bio }) => {
  const variants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-neon-blue/20 to-neon-pink/20"
    >
      <div className="max-w-6xl mx-auto px-6 py-32 text-center relative z-10">
        <motion.div
          initial="hidden"
          animate="visible"
          transition={{ staggerChildren: 0.15 }}
        >
          <motion.p
            variants={variants}
            className="font-['Orbitron'] text-neon-green text-lg mb-6"
          >
            // Welcome to my digital realm
          </motion.p>

          <motion.h1
            variants={variants}
            className="text-6xl md:text-8xl font-bold mb-8 animate-glitch"
            style={{
              background:
                "linear-gradient(to right, var(--neon-pink), var(--neon-blue))",
              WebkitBackgroundClip: "text",
              backgroundClip: "text",
              color: "var(--neon-blue)",
            }}
          >
            {name || "Anonymous"}
          </motion.h1>

          <motion.h2
            variants={variants}
            className="text-3xl md:text-5xl font-medium mb-10 text-neon-yellow"
          >
            {title}
          </motion.h2>

          <motion.p
            variants={variants}
            className="text-lg md:text-xl max-w-3xl mx-auto text-neon-blue font-['Roboto_Mono']"
          >
            {bio}
          </motion.p>

          <motion.div
            variants={variants}
            className="flex flex-col sm:flex-row justify-center gap-6"
          >
            <motion.a
              href="#projects"
              className="px-10 py-4 bg-gradient-to-r from-neon-pink to-neon-blue text-white font-['Orbitron'] rounded-lg hover:shadow-[0_0_20px_rgba(255,0,255,0.8)] transition-all relative overflow-hidden group"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
            >
              <span className="relative z-10">Explore Projects</span>
              <span className="absolute inset-0 bg-neon-green/50 opacity-0 group-hover:opacity-100 transition-opacity"></span>
            </motion.a>
            <motion.a
              href="#contact"
              className="px-10 py-4 border-2 border-neon-green text-neon-green font-['Orbitron'] rounded-lg hover:bg-neon-green/20 transition-all"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
            >
              Connect Now
            </motion.a>
          </motion.div>
        </motion.div>

        <motion.a
          href="#skills"
          className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
          animate={{ y: [0, 15, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
        >
          <FiChevronDown size={30} className="text-neon-pink animate-pulse" />
        </motion.a>
      </div>
    </section>
  );
};

export default Hero15;
