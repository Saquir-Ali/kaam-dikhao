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
      .replace(/(?:^|\\s|_)([a-z])/g, (_, c) => c.toUpperCase())
  );
};

const getCategory = (level) => {
  if (level >= 85) return "Expert";
  if (level >= 70) return "Intermediate";
  return "Beginner";
};

const badgeColors = {
  Expert: "bg-green-500 text-black",
  Intermediate: "bg-yellow-500 text-black",
  Beginner: "bg-pink-400 text-white",
};

const SkillCard = ({ name, level }) => {
  const iconKey = formatIconName(name);
  const IconComponent = SiIcons[iconKey];
  const tier = getCategory(level);

  return (
    <motion.div
      className="bg-neutral-900 border border-neutral-800 p-6 rounded-xl shadow hover:shadow-pink-500/30 transition flex flex-col items-center text-center"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4 }}
    >
      <div className="mb-3 text-pink-500">
        <IconContext.Provider value={{ size: "2em" }}>
          {IconComponent ? <IconComponent /> : <span>{"</>"}</span>}
        </IconContext.Provider>
      </div>
      <h4 className="text-white font-semibold text-lg">{name}</h4>
      <span
        className={`mt-2 px-3 py-1 text-xs font-bold uppercase rounded-full ${badgeColors[tier]}`}
      >
        {tier}
      </span>
    </motion.div>
  );
};

const Skills9 = ({ skills = [] }) => {
  return (
    <section
      id="skills"
      className="bg-black text-white py-20 border-t border-neutral-800"
    >
      <div className="max-w-6xl mx-auto px-6 text-center">
        <motion.h2
          className="text-3xl md:text-4xl font-bold mb-14"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <span className="text-pink-500">Tools I Use</span>
        </motion.h2>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-8">
          {skills.map((skill, i) => (
            <SkillCard key={i} name={skill.name} level={skill.level} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills9;
