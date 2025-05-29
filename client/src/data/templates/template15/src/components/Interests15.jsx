import { motion } from "framer-motion";
import * as FaIcons from "react-icons/fa";

// Fallback map for known keywords (you can expand this)
const keywordMap = {
  gaming: "FaGamepad",
  "sci-fi movies": "FaFilm",
  music: "FaMusic",
  reading: "FaBook",
  books: "FaBookOpen",
  art: "FaPalette",
  "public speaking": "FaMicrophone",
  travel: "FaPlane",
  coding: "FaCode",
  photography: "FaCamera",
  writing: "FaPenFancy",
  cooking: "FaUtensils",
};

export const renderIcon = (icon = "") => {
  const key = icon.toLowerCase().trim();

  // 1. Check known keywords
  if (keywordMap[key] && FaIcons[keywordMap[key]]) {
    return FaIcons[keywordMap[key]];
  }

  // 2. Try to build a dynamic Fa icon component name
  const pascalCase = key
    .split(/[\s-_]+/)
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join("");
  const dynamicIconName = `Fa${pascalCase}`;

  if (FaIcons[dynamicIconName]) return FaIcons[dynamicIconName];

  // 3. Fallback
  return FaIcons.FaLink;
};
// Interest card with icon and title
const InterestCard = ({ title, icon }) => {
  const Icon = renderIcon(icon);
  return (
    <motion.div
      className="bg-black/50 rounded-xl p-6 border-2 border-neon-green/50 hover:border-neon-pink shadow-[0_0_10px_rgba(0,255,255,0.4)] transition-all will-change-transform-opacity"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      whileHover={{ scale: 1.05 }}
    >
      <div className="flex items-center mb-4">
        <div className="p-3 rounded-lg bg-neon-green/20 mr-4 text-neon-pink">
          <Icon size={24} />
        </div>
        <h3
          className="font-['Orbitron'] text-xl"
          style={{ color: "var(--neon-yellow)" }}
        >
          {title}
        </h3>
      </div>
    </motion.div>
  );
};

// Main interests section
const Interests15 = ({ interests = [] }) => {
  return (
    <section id="interests" className="py-24">
      <div className="max-w-6xl mx-auto px-6">
        <motion.h2
          className="text-4xl md:text-5xl font-['Orbitron'] font-bold text-center mb-16 will-change-transform-opacity"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          style={{
            background:
              "linear-gradient(to right, var(--neon-green), var(--neon-pink))",
            WebkitBackgroundClip: "text",
            backgroundClip: "text",
            color: "var(--neon-green)",
          }}
        >
          Personal Interests
        </motion.h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {interests.map((interest, i) => (
            <InterestCard key={i} title={interest.title} icon={interest.icon} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Interests15;
