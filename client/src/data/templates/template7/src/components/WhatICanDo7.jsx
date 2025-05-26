import * as FiIcons from "react-icons/fi";
import { motion } from "framer-motion";

// Keyword-to-icon-name map for fallback
const iconKeywordMap = {
  frontend: "code",
  backend: "layers",
  api: "layers",
  development: "code",
  team: "users",
  collaboration: "users",
  database: "database",
  debugging: "alert-circle",
  performance: "activity",
  devops: "settings",
  ui: "layout",
  ux: "layout",
  d: "cpu",
};

// Convert kebab-case/snake_case to PascalCase (e.g., alert-circle → AlertCircle)
const toPascalCase = (str) =>
  str
    .replace(/[-_](.)/g, (_, char) => char.toUpperCase())
    .replace(/^(.)/, (_, char) => char.toUpperCase());

// Detect if input is an emoji or symbol
const isEmoji = (str) => /^[^\p{Letter}\p{Number}]{1,2}$/u.test(str);

// Choose icon: emoji > icon string > title keyword > fallback
const renderIcon = (item) => {
  const userIcon = item.icon;

  // 1. Direct emoji/icon string
  if (userIcon && isEmoji(userIcon)) {
    return <span className="text-2xl">{userIcon}</span>;
  }

  // 2. React icon from string (e.g., "alert-circle")
  const iconName = userIcon || guessIconNameFromTitle(item.title);
  const componentName = "Fi" + toPascalCase(iconName);
  const IconComponent = FiIcons[componentName];

  // 3. Valid icon component or fallback
  return IconComponent ? <IconComponent size={24} /> : <FiIcons.FiTerminal size={24} />;
};

// Guess icon name from title
const guessIconNameFromTitle = (title) => {
  const lower = title.toLowerCase();
  for (const [keyword, icon] of Object.entries(iconKeywordMap)) {
    if (lower.includes(keyword)) return icon;
  }
  return "terminal";
};

const WhatICanDo7 = ({ capabilities }) => {
  return (
    <section
      id="whatican"
      className="bg-black text-white py-20 border-t border-gray-800"
    >
      <div className="max-w-6xl mx-auto px-6">
        <motion.h2
          className="text-3xl md:text-4xl font-bold text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <span className="text-green-400">What I Can Do</span>
        </motion.h2>

        <div className="grid md:grid-cols-3 gap-10">
          {capabilities.map((item, i) => (
            <motion.div
              key={i}
              className="bg-gray-900 border border-gray-800 p-6 rounded-xl shadow hover:shadow-md transition"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
            >
              <div className="flex items-center gap-4 mb-4 text-green-400">
                <div className="p-3 bg-green-400/10 rounded-full flex items-center justify-center">
                  {renderIcon(item)}
                </div>
                <h4 className="text-lg font-bold text-white">{item.title}</h4>
              </div>
              <p className="text-sm text-gray-400 leading-relaxed">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhatICanDo7;
