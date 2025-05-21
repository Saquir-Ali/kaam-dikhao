import { motion } from "framer-motion";
import { FiGithub, FiLinkedin, FiTwitter } from "react-icons/fi";

const Header9 = ({ name, activeSection, social }) => {
  const navItems = [
    { name: "Skills", id: "skills" },
    { name: "Projects", id: "projects" },
    { name: "Spotlight", id: "spotlight" },
    { name: "Contact", id: "contact" },
  ];

  return (
    <header>
      <div className="flex items-center justify-between gap-6 px-6 py-3">
        {/* Logo */}
        <div className="font-mono text-white text-sm tracking-wider">
          ~/ | <span className="text-pink-500">{name}</span>
        </div>

        {/* Navigation */}
        <nav className="hidden md:flex items-center gap-6 text-sm text-white font-mono">
          {navItems.map((item) => (
            <motion.a
              key={item.id}
              href={`#${item.id}`}
              className={`hover:text-pink-400 transition ${
                activeSection === item.id ? "text-pink-500 font-semibold" : ""
              }`}
              whileHover={{ y: -2 }}
            >
              {item.name}
            </motion.a>
          ))}
        </nav>

        {/* Social Links */}
        <div className="flex items-center space-x-4 text-white">
          {social.map((item, index) => {
            const Icon =
              item.platform === "github"
                ? FiGithub
                : item.platform === "linkedin"
                ? FiLinkedin
                : FiTwitter;
            return (
              <a
                key={index}
                href={item.url}
                className="hover:text-pink-400 transition"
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

export default Header9;
