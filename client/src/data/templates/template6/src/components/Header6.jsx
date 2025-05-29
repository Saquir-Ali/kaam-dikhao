import { motion } from "framer-motion";
import { FiMenu, FiX } from "react-icons/fi";

const Header6 = ({ name, activeSection, isMenuOpen, setIsMenuOpen }) => {
  return (
    <motion.header
      className="absolute top-0 left-0 right-0 z-50 bg-gray-950/90 backdrop-blur-md border-b border-gray-800"
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ type: "spring", stiffness: 300 }}
    >
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <motion.div
          className="flex items-center space-x-2"
          whileHover={{ scale: 1.05 }}
        >
          <span className="text-cyan-400 font-bold tracking-wider">{name}</span>
        </motion.div>

        <nav className="hidden md:flex items-center space-x-8">
          {["home", "skills", "projects", "about", "contact"].map((item) => (
            <motion.a
              key={item}
              href={`#${item}`}
              className={`relative uppercase text-sm tracking-wider ${
                activeSection === item
                  ? "text-cyan-400"
                  : "text-gray-400 hover:text-white"
              }`}
              whileHover={{ y: -2 }}
            >
              {item}
              {activeSection === item && (
                <motion.span
                  className="absolute -bottom-1 left-0 w-full h-0.5 bg-cyan-400"
                  layoutId="navUnderline"
                />
              )}
            </motion.a>
          ))}
        </nav>

        <button
          className="md:hidden text-gray-400 hover:text-white"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? <FiX size={24} /> : <FiMenu size={24} />}
        </button>
      </div>
    </motion.header>
  );
};

export default Header6;
