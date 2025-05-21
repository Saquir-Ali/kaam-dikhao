import { motion } from "framer-motion";
import { IconContext } from "react-icons";
import * as SiIcons from "react-icons/si";

const formatIconName = (skillName) => {
  return (
    "Si" +
    skillName
      .toLowerCase()
      .replace(/\+/g, "plus")
      .replace(/\./g, "dot")
      .replace(/[^a-z0-9]/g, "")
      .replace(/(?:^|\s|_)([a-z])/g, (_, c) => c.toUpperCase())
  );
};

const getTier = (level) => {
  if (level >= 85) return "Advanced";
  if (level >= 60) return "Intermediate";
  return "Beginner";
};

const tierColor = {
  Advanced: "bg-green-600 text-white",
  Intermediate: "bg-yellow-500 text-black",
  Beginner: "bg-gray-300 text-black",
};

const SkillCard = ({ name, level }) => {
  const IconComponent = SiIcons[formatIconName(name)];
  const tier = getTier(level);

  return (
    <motion.div
      className="bg-neutral-900 border border-neutral-800 rounded-xl px-5 py-6 text-center flex flex-col items-center hover:shadow-xl transition"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4 }}
    >
      <div className="text-green-400 mb-4">
        <IconContext.Provider value={{ size: "2em" }}>
          {IconComponent ? <IconComponent /> : <span>{"</>"}</span>}
        </IconContext.Provider>
      </div>
      <h3 className="text-white font-semibold text-lg mb-2">{name}</h3>
      <span
        className={`px-3 py-1 rounded-full text-xs font-semibold ${tierColor[tier]}`}
      >
        {tier}
      </span>
    </motion.div>
  );
};

const Skills7 = ({ skills = [] }) => {
  return (
    <section
      id="skills"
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
          <span className="text-green-400">My Skills</span>
        </motion.h2>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
          {skills.map((skill, i) => (
            <SkillCard key={i} name={skill.name} level={skill.level} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills7;
