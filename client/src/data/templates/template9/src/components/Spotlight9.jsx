import { motion } from "framer-motion";
import * as FiIcons from "react-icons/fi";

// 🔧 Convert kebab/snake_case to PascalCase
const toPascalCase = (str) =>
  str.replace(/[-_](.)/g, (_, c) => c.toUpperCase()).replace(/^(.)/, (_, c) => c.toUpperCase());

// 🔍 Check if a string is an emoji
const isEmoji = (str) => /^[^\p{Letter}\p{Number}]{1,2}$/u.test(str);

// 🧠 Render icon dynamically (emoji, string name, or JSX)
const renderDynamicIcon = (icon) => {
  if (typeof icon === "object" && icon !== null && icon.$$typeof) {
    return icon; // JSX element like <FiCoffee />
  }

  if (typeof icon === "string" && isEmoji(icon)) {
    return <span className="text-2xl leading-none">{icon}</span>; // Emoji
  }

  if (typeof icon === "string") {
    const IconComponent = FiIcons["Fi" + toPascalCase(icon)];
    return IconComponent ? <IconComponent size={24} /> : <FiIcons.FiTerminal size={24} />;
  }

  return <FiIcons.FiTerminal size={24} />; // Fallback icon
};

// 🌟 Spotlight Component
const Spotlight9 = ({ highlights = [] }) => {
  if (!Array.isArray(highlights)) return null;

  return (
    <section id="spotlight" className="bg-black text-white py-24 border-t border-neutral-800">
      <div className="max-w-6xl mx-auto px-6">
        <motion.h2
          className="text-3xl md:text-4xl font-bold text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <span className="text-pink-500">Beyond the Code</span>
        </motion.h2>

        <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-8">
          {highlights.map((item, index) => (
            <motion.div
              key={index}
              className="bg-neutral-900 border border-neutral-800 p-6 rounded-xl text-center hover:shadow-pink-500/30 transition"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
            >
              <div className="text-pink-500 text-2xl mb-3">
                {renderDynamicIcon(item.icon)}
              </div>
              <h4 className="text-lg font-semibold text-white">{item.title}</h4>
              <p className="text-sm text-gray-400 mt-2">{item.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Spotlight9;
