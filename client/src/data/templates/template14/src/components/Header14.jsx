import { motion } from "framer-motion";
import {
  FiHome,
  FiCode,
  FiBookOpen,
  FiUser,
  FiBriefcase,
} from "react-icons/fi";

const navItems = [
  { id: "home", label: "Home", icon: <FiHome /> },
  { id: "skills", label: "Skills", icon: <FiCode /> },
  { id: "experience", label: "Experience", icon: <FiBriefcase /> },
  { id: "projects", label: "Projects", icon: <FiBookOpen /> },
  { id: "contact", label: "Contact", icon: <FiUser /> },
];

const Header14 = ({ name = "Username" }) => {
  return (
    <motion.header
      className="mt-10 md:mt-0 fixed top-4 left-1/2 -translate-x-1/2 z-50 w-[90%] max-w-5xl bg-[rgba(26,26,46,0.7)] backdrop-blur-lg border border-[rgba(255,255,255,0.1)] rounded-2xl px-4 py-2.5 flex justify-between items-center shadow-xl shadow-purple-500/10"
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      {/* Logo dot + username */}
      <motion.div
        className="flex items-center gap-2"
        whileHover={{ scale: 1.05 }}
        transition={{ type: "spring", stiffness: 300 }}
      >
        <div className="w-3.5 h-3.5 rounded-full bg-gradient-to-r from-purple-500 to-blue-500 animate-pulse" />
        <span className="text-lg font-bold tracking-wide bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent animate-gradient select-none">
          {name}
        </span>
      </motion.div>

      {/* Desktop Navigation */}
      <nav className="hidden md:flex gap-4 text-sm font-medium">
        {navItems.map((item, i) => (
          <motion.a
            key={i}
            href={`#${item.id}`}
            className="flex items-center gap-1.5 px-3 py-1.5 text-gray-200 hover:text-white rounded-lg transition-all group relative"
            whileHover={{ y: -2, backgroundColor: "rgba(147, 51, 234, 0.1)" }}
            whileTap={{ scale: 0.95 }}
          >
            <span className="group-hover:text-purple-400 transition-colors">
              {item.icon}
            </span>
            <span>{item.label}</span>
            <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-purple-400 to-blue-400 transition-all group-hover:w-full" />
          </motion.a>
        ))}
      </nav>

      {/* Mobile Menu Button */}
      <motion.div
        className="md:hidden text-white"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <line x1="3" y1="12" x2="21" y2="12"></line>
          <line x1="3" y1="6" x2="21" y2="6"></line>
          <line x1="3" y1="18" x2="21" y2="18"></line>
        </svg>
      </motion.div>
    </motion.header>
  );
};

export default Header14;
