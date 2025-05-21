import { motion } from "framer-motion";
import { FiChevronDown } from "react-icons/fi";

const Hero5 = ({ name, title, bio }) => {
  const variants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center"
    >
      <div className="max-w-6xl mx-auto px-6 py-32 text-center relative z-10">
        <motion.div
          initial="hidden"
          animate="visible"
          transition={{ staggerChildren: 0.1 }}
        >
          <motion.div variants={variants}>
            <p className="text-pink-500 mb-4 font-mono">Hello, I'm</p>
          </motion.div>

          <motion.h1
            variants={variants}
            className="text-5xl md:text-7xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-pink-500 to-purple-600"
          >
            {name}
          </motion.h1>

          <motion.h2
            variants={variants}
            className="text-2xl md:text-4xl font-medium mb-8 text-gray-700"
          >
            {title}
          </motion.h2>

          <motion.p
            variants={variants}
            className="text-lg md:text-xl max-w-2xl mx-auto text-gray-600 mb-12"
          >
            {bio}
          </motion.p>

          <motion.div
            variants={variants}
            className="flex flex-col sm:flex-row justify-center gap-4"
          >
            <motion.a
              href="#projects"
              className="px-8 py-3 bg-pink-500 text-white rounded-lg hover:bg-pink-600 transition-colors relative overflow-hidden group"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <span className="relative z-10">View My Work</span>
              <span className="absolute inset-0 bg-gradient-to-r from-pink-600 to-purple-600 opacity-0 group-hover:opacity-100 transition-opacity"></span>
            </motion.a>

            <motion.a
              href="#contact"
              className="px-8 py-3 border border-pink-500 text-pink-500 rounded-lg hover:bg-pink-200 transition-colors"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Let's Connect
            </motion.a>
          </motion.div>
        </motion.div>

        <motion.a
          href="#expertise"
          className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
        >
          <FiChevronDown size={24} className="text-pink-500" />
        </motion.a>
      </div>
    </section>
  );
};

export default Hero5;
