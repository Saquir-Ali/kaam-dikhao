import { motion } from "framer-motion";
import { FiGithub, FiLinkedin, FiTwitter } from "react-icons/fi";

const Header7 = ({ name, activeSection, social }) => {
  const navItems = [
    { name: "Skills", id: "skills" },
    { name: "Projects", id: "projects" },
    { name: "What I Can Do", id: "whatican" },
    { name: "Contact", id: "contact" },
  ];

  return (
    <header className="md:fixed top-0 w-full z-50 bg-black/80 backdrop-blur border-b border-neutral-800">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between text-white">
        {/* Logo / Name */}
        <div className="flex items-center space-x-3 font-bold text-lg tracking-tight text-white">
          <div className="w-3 h-3 rounded-full bg-green-400 animate-pulse" />
          <span>{name}</span>
        </div>

        {/* Nav Links */}
        <nav className="hidden md:flex items-center space-x-6 font-medium text-sm text-gray-400">
          {navItems.map((item) => (
            <motion.a
              key={item.id}
              href={`#${item.id}`}
              className={`hover:text-white ${
                activeSection === item.id ? "text-green-400" : ""
              }`}
              whileHover={{ y: -2 }}
            >
              {item.name}
            </motion.a>
          ))}
        </nav>

        {/* Social Links */}
        <div className="flex items-center space-x-4 text-gray-400">
          {social?.map((item, i) => {
            const Icon =
              item.platform === "github"
                ? FiGithub
                : item.platform === "linkedin"
                ? FiLinkedin
                : FiTwitter;
            return (
              <a
                key={i}
                href={item.url}
                className="hover:text-green-400 transition-colors"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Icon size={18} />
              </a>
            );
          })}
        </div>
      </div>
    </header>
  );
};

export default Header7;
