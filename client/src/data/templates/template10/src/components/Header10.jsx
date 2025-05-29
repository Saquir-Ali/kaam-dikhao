import { FiGithub, FiLinkedin, FiTwitter, FiMail } from "react-icons/fi";
import { motion } from "framer-motion";

const Header10 = ({ name, activeSection, social }) => {
  const navItems = [
    { name: "About", id: "about" },
    { name: "Skills", id: "skills" },
    { name: "Projects", id: "projects" },
    { name: "Contact", id: "contact" },
  ];

  return (
    <header className="h-12 flex items-center w-full">
      {/* 👇 Constrained inner layout matches Create.jsx width */}
      <div className="w-[90%] max-w-7xl mx-auto flex items-center justify-between">
        {/* Name/Logo */}
        <div className="font-mono text-white text-sm tracking-wide">
          ~/<span className="text-pink-500">{name.split(" ").slice(-1)}</span>
        </div>

        {/* Navigation */}
        <nav className="hidden md:flex gap-6">
          {navItems.map((item) => (
            <motion.a
              key={item.id}
              href={`#${item.id}`}
              className={`text-sm font-mono transition-all ${
                activeSection === item.id
                  ? "font-bold text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-purple-500"
                  : "text-white hover:text-pink-400"
              }`}
              whileHover={{ scale: 1.05 }}
            >
              {item.name}
            </motion.a>
          ))}
        </nav>

        {/* Social Icons */}
        <div className="flex items-center gap-4">
          {social.map((item, i) => {
            let Icon;
            switch (item.platform) {
              case "github":
                Icon = FiGithub;
                break;
              case "linkedin":
                Icon = FiLinkedin;
                break;
              case "twitter":
                Icon = FiTwitter;
                break;
              case "email":
                Icon = FiMail;
                break;
              default:
                return null;
            }
            return (
              <a
                key={i}
                href={item.url}
                className="text-white hover:text-pink-400 transition-colors"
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

export default Header10;
