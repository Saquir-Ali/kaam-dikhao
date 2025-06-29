import { motion } from "framer-motion";
import { FiGithub, FiLinkedin, FiTwitter } from "react-icons/fi";

const Header4 = ({ name, activeSection, social }) => {
  const navItems = [
    { name: "Skills", id: "skills" },
    { name: "Projects", id: "projects" },
    { name: "Experience", id: "experience" },
    { name: "Contact", id: "contact" },
  ];

  return (
    <header className="md:fixed top-0 w-full z-50 bg-gray-950/90 backdrop-blur-md border-b border-gray-800">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <div className="w-3 h-3 rounded-full bg-cyan-400 animate-pulse"></div>
          <span className="font-mono text-cyan-400">{name}</span>
        </div>

        <nav className="hidden md:flex items-center space-x-8">
          {navItems.map((item) => (
            <motion.a
              key={item.id}
              href={`#${item.id}`}
              className={`relative font-mono text-sm ${
                activeSection === item.id
                  ? "text-cyan-400"
                  : "text-gray-400 hover:text-gray-200"
              }`}
              whileHover={{ y: -2 }}
            >
              {item.name}
              {activeSection === item.id && (
                <motion.span
                  className="absolute -bottom-1 left-0 w-full h-0.5 bg-cyan-400"
                  layoutId="navUnderline"
                />
              )}
            </motion.a>
          ))}
        </nav>

        <div className="flex items-center space-x-4">
          <a
            href={social?.github}
            className="p-2 text-gray-400 hover:text-cyan-400 transition-colors"
            aria-label="GitHub"
          >
            <FiGithub size={18} />
          </a>
          <a
            href={social?.linkedin}
            className="p-2 text-gray-400 hover:text-cyan-400 transition-colors"
            aria-label="LinkedIn"
          >
            <FiLinkedin size={18} />
          </a>
          <a
            href={social?.twitter}
            className="p-2 text-gray-400 hover:text-cyan-400 transition-colors"
            aria-label="Twitter"
          >
            <FiTwitter size={18} />
          </a>
        </div>
      </div>
    </header>
  );
};

export default Header4;
