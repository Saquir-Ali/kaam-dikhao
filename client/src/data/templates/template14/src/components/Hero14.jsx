import { motion } from "framer-motion";
import * as FiIcons from "react-icons/fi";
import * as SiIcons from "react-icons/si";
import { FaLink } from "react-icons/fa";

// Dynamic icon resolver
const iconMap = {
  github: FiIcons.FiGithub,
  linkedin: FiIcons.FiLinkedin,
  twitter: FiIcons.FiTwitter,
  email: FiIcons.FiMail,
};

const renderIcon = (platform) => {
  if (!platform) return FaLink;

  const key = platform.toLowerCase().trim();

  if (iconMap[key]) return iconMap[key];

  const pascalCase = key
    .split(/[\s-_]+/)
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join("");

  const simpleIconName = `Si${pascalCase}`;
  const DynamicIcon = SiIcons[simpleIconName];

  return DynamicIcon || FaLink;
};

const Hero14 = ({ name, title, bio, social = [], resumeUrl = "#" }) => {
  return (
    <section
      id="home"
      className="relative h-screen w-full flex items-center justify-center px-4 sm:px-8 md:px-16 lg:px-24"
    >
      <motion.div
        className="space-y-4 max-w-2xl text-center z-10"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        {/* Welcome Label */}
        <motion.p
          className="text-xs sm:text-sm uppercase tracking-widest text-purple-300 flex items-center justify-center gap-2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          <span className="w-3 h-px bg-purple-300" /> Welcome
        </motion.p>

        {/* Name */}
        <motion.h1
          className="text-4xl sm:text-5xl md:text-6xl font-extrabold bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent leading-tight"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          {name}
        </motion.h1>

        {/* Title */}
        <motion.h2
          className="text-lg sm:text-xl md:text-2xl font-medium text-gray-200 italic"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          {title}
        </motion.h2>

        {/* Bio */}
        <motion.p
          className="text-sm sm:text-base md:text-lg text-gray-300 leading-relaxed max-w-lg mx-auto"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          {bio}
        </motion.p>

        {/* Social Icons */}
        <motion.div
          className="flex gap-3 pt-4 justify-center"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
        >
          {social.map((item, index) => {
            const Icon = renderIcon(item.platform);
            const href =
              item.platform === "email" ? `mailto:${item.url}` : item.url;
            return (
              <motion.a
                key={index}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-200 hover:text-white transition-all p-2 rounded-full bg-[#1a1a1a] hover:bg-gradient-to-r from-purple-500 to-pink-500 shadow-md hover:shadow-purple-500/40"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.9 }}
              >
                <Icon className="text-lg sm:text-xl" />
              </motion.a>
            );
          })}
        </motion.div>

        {/* Resume Button */}
        {resumeUrl && resumeUrl !== "#" && (
          <motion.a
            href={resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 mt-6 px-5 py-2.5 text-sm sm:text-base font-bold text-white rounded-lg bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 shadow-md hover:shadow-purple-500/40 transition-all"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
          >
            Download Resume
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
              <polyline points="7 10 12 15 17 10"></polyline>
              <line x1="12" y1="15" x2="12" y2="3"></line>
            </svg>
          </motion.a>
        )}
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div
        className="absolute bottom-6 left-1/2 transform -translate-x-1/2"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          delay: 1.2,
          repeat: Infinity,
          repeatType: "reverse",
          duration: 0.8,
        }}
      >
        <svg
          width="28"
          height="28"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="text-purple-300"
        >
          <path d="M12 5v14M7 14l5 5 5-5" />
        </svg>
      </motion.div>
    </section>
  );
};

export default Hero14;
