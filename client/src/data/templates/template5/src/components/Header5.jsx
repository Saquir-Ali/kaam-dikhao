import { motion } from "framer-motion";
import { FiGithub, FiInstagram } from "react-icons/fi";
import { FaDribbble } from "react-icons/fa";

const Header5 = ({ name, activeSection, social }) => {
  const navItems = [
    { name: "Expertise", id: "expertise" },
    { name: "Projects", id: "projects" },
    { name: "Education", id: "education" },
    { name: "Interests", id: "interests" },
    { name: "Contact", id: "contact" },
  ];

  const getSocialIcon = (platform) => {
    switch (platform.toLowerCase()) {
      case "github":
        return <FiGithub size={18} />;
      case "dribbble":
        return <FaDribbble size={18} />;
      case "instagram":
        return <FiInstagram size={18} />;
      default:
        return null;
    }
  };

  return (
    <header className="md:fixed top-0 w-full z-50 backdrop-blur-md border-b border-gray-300">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <motion.div
          className="flex items-center space-x-2"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
        >
          <span className="font-serif text-xl font-medium text-gray-800">
            {name}
          </span>
        </motion.div>

        <nav className="hidden md:flex items-center space-x-8">
          {navItems.map((item) => (
            <motion.a
              key={item.id}
              href={`#${item.id}`}
              className={`relative text-sm ${
                activeSection === item.id
                  ? "text-pink-500 font-medium"
                  : "text-gray-800 hover:text-pink-200"
              }`}
              whileHover={{ y: -2 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              {item.name}
              {activeSection === item.id && (
                <motion.span
                  className="absolute -bottom-1 left-0 w-full h-0.5 bg-pink-400"
                  layoutId="navUnderline"
                />
              )}
            </motion.a>
          ))}
        </nav>

        <div className="flex items-center space-x-4">
          {social.map((item, index) => (
            <motion.a
              key={index}
              href={item.url}
              className="p-2 text-gray-600 hover:text-pink-500 transition-colors"
              aria-label={item.platform}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
            >
              {getSocialIcon(item.platform)}
            </motion.a>
          ))}
        </div>
      </div>
    </header>
  );
};

export default Header5;
