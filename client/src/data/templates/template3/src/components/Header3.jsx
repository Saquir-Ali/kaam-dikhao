import { motion } from "framer-motion";
import { FiCode } from "react-icons/fi";
import { FaGithub } from "react-icons/fa";

const Header3 = ({ name, social }) => {
  const navItems = [
    { name: "Skills", href: "#skills" },
    { name: "Projects", href: "#projects" },
    { name: "Experience", href: "#experience" },
  ];
  const githubUrl = social.find(item => item.platform.toLowerCase() === "github")?.url;

  return (
    <header className="sticky top-0 z-50 bg-white/80 dark:bg-gray-900/80 backdrop-blur-md shadow-sm">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <FiCode className="text-2xl text-indigo-600 dark:text-indigo-400" />
          <span className="font-mono font-bold text-lg dark:text-white">
            {name}
          </span>
        </div>

        <nav className="hidden md:flex items-center space-x-8">
          {navItems.map((item) => (
            <motion.a
              key={item.name}
              href={item.href}
              className="text-gray-600 dark:text-gray-300 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors font-medium"
              whileHover={{ y: -2 }}
            >
              {item.name}
            </motion.a>
          ))}
        </nav>

        <div className="flex items-center space-x-4">
          <a
            href={githubUrl}
            className="p-2 text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white transition-colors"
            aria-label="GitHub"
          >
            <FaGithub size={18} />
          </a>
        </div>
      </div>
    </header>
  );
};

export default Header3;
