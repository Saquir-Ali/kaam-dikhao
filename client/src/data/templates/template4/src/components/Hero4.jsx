import { motion } from "framer-motion";
import { FiChevronDown } from "react-icons/fi";

const Hero4 = ({ name, title, bio }) => {
  const variants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-cyan-900/20 to-purple-900/20"></div>

      <div className="max-w-6xl mx-auto px-6 py-32 text-center relative z-10">
        <motion.div
          initial="hidden"
          animate="visible"
          transition={{ staggerChildren: 0.1 }}
        >
          <motion.div variants={variants}>
            <p className="font-mono text-cyan-400 mb-4">Hi, my name is</p>
          </motion.div>

          <motion.h1
            variants={variants}
            className="text-5xl md:text-7xl font-bold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-400"
          >
            {name}
          </motion.h1>

          <motion.h2
            variants={variants}
            className="text-3xl md:text-5xl font-medium mb-8 text-gray-300"
          >
            {title}
          </motion.h2>

          <motion.p
            variants={variants}
            className="text-lg md:text-xl max-w-2xl mx-auto text-gray-400 mb-12"
          >
            {bio}
          </motion.p>

          <motion.div
            variants={variants}
            className="flex flex-col sm:flex-row justify-center gap-4"
          >
            <motion.a
              href="#projects"
              className="px-8 py-3 bg-cyan-600 text-white font-mono rounded hover:bg-cyan-500 transition-colors relative overflow-hidden group"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <span className="relative z-10">View My Work</span>
              <span className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-purple-600 opacity-0 group-hover:opacity-100 transition-opacity"></span>
            </motion.a>
            <motion.a
              href="#contact"
              className="px-8 py-3 border border-cyan-400 text-cyan-400 font-mono rounded hover:bg-cyan-400/10 transition-colors"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Contact Me
            </motion.a>
          </motion.div>
        </motion.div>

        <motion.a
          href="#skills"
          className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
        >
          <FiChevronDown size={24} className="text-cyan-400" />
        </motion.a>
      </div>
    </section>
  );
};

export default Hero4;
