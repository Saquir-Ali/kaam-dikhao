import { motion } from "framer-motion";
import { FiGithub, FiLinkedin, FiTwitter } from "react-icons/fi";

const Header15 = ({ name, activeSection, social }) => {
  const navItems = [
    { name: "Skills", id: "skills" },
    { name: "Interests", id: "interests" }, // Added Interests
    { name: "Projects", id: "projects" },
    { name: "Experience", id: "experience" },
    { name: "Contact", id: "contact" },
  ];

  return (
    <header className="md:fixed top-0 w-full z-50 bg-black/80 backdrop-blur-lg border-b border-neon-pink/50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="w-4 h-4 rounded-full bg-neon-green animate-pulse-glow"></div>
          <span
            className="font-['Orbitron'] text-xl tracking-wide"
            style={{ color: "var(--neon-blue)" }}
          >
            {name || "Anonymous"}
          </span>
        </div>

        <nav className="hidden md:flex items-center space-x-10">
          {navItems.map((item) => (
            <motion.a
              key={item.id}
              href={`#${item.id}`}
              className={`font-['Orbitron'] text-sm tracking-wide ${
                activeSection === item.id
                  ? "text-neon-pink"
                  : "text-neon-blue hover:text-neon-pink"
              } relative group`}
              whileHover={{ scale: 1.1 }}
            >
              {item.name}
              {activeSection === item.id && (
                <motion.span
                  className="absolute -bottom-2 left-0 w-full h-1 bg-gradient-to-r from-neon-pink to-neon-blue"
                  layoutId="navUnderline"
                />
              )}
              <span className="absolute inset-0 bg-neon-pink/20 opacity-0 group-hover:opacity-100 transition-opacity rounded"></span>
            </motion.a>
          ))}
        </nav>

        <div className="flex items-center space-x-5">
          {social.slice(0, 3).map(({ platform, url }, index) => (
            <a
              key={index}
              href={platform === "email" ? `mailto:${url}` : url}
              className="p-2 text-neon-blue hover:text-neon-pink transition-colors transform hover:scale-110"
              aria-label={platform}
            >
              {platform === "github" && <FiGithub size={20} />}
              {platform === "linkedin" && <FiLinkedin size={20} />}
              {platform === "twitter" && <FiTwitter size={20} />}
            </a>
          ))}
        </div>
      </div>
    </header>
  );
};

export default Header15;
