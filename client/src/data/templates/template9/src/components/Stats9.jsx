import * as FiIcons from "react-icons/fi";
import { motion } from "framer-motion";

// Convert kebab/snake_case to PascalCase
const toPascalCase = (str) =>
  str
    .replace(/[-_](.)/g, (_, c) => c.toUpperCase())
    .replace(/^(.)/, (_, c) => c.toUpperCase());

// Check if value is an emoji
const isEmoji = (str) => /^[^\p{Letter}\p{Number}]{1,2}$/u.test(str);

// Render icon (emoji, JSX, string-based)
const renderDynamicIcon = (icon) => {
  if (typeof icon === "object" && icon !== null && icon.$$typeof) {
    return icon;
  }

  if (typeof icon === "string" && isEmoji(icon)) {
    return <span className="text-2xl leading-none">{icon}</span>;
  }

  if (typeof icon === "string") {
    const iconComponentName = "Fi" + toPascalCase(icon);
    const IconComponent = FiIcons[iconComponentName];
    return IconComponent ? <IconComponent size={24} /> : <FiIcons.FiTerminal size={24} />;
  }

  return <FiIcons.FiTerminal size={24} />;
};

const Stats9 = ({ stats=[] }) => {
  if (!Array.isArray(stats)) return null;
  return (
    <section className="bg-black text-white py-20 border-t border-neutral-800">
      <div className="max-w-6xl mx-auto px-6 text-center">
        <motion.h2
          className="text-3xl md:text-4xl font-bold mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <span className="text-pink-500">Stats & Highlights</span>
        </motion.h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((item, index) => (
            <motion.div
              key={index}
              className="bg-gradient-to-br from-purple-700 via-pink-600 to-red-500 p-6 rounded-xl shadow-xl flex flex-col items-center justify-center text-white"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <div className="mb-3">{renderDynamicIcon(item.icon)}</div>
              <h3 className="text-2xl font-extrabold">{item.title}</h3>
              <p className="text-sm text-white/90 mt-1">{item.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stats9;
