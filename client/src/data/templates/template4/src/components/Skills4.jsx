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
      .replace(/[^a-z0-9]/g, "") // remove non-alphanumerics
      .replace(/(?:^|\s|_)([a-z])/g, (_, c) => c.toUpperCase())
  );
};

const SkillCard = ({ name, level }) => {
  const iconKey = formatIconName(name);
  const IconComponent = SiIcons[iconKey];

  return (
    <motion.div
      className="bg-gray-900 rounded-lg p-6 border border-gray-800 hover:border-cyan-400/30 transition-colors"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      whileHover={{ y: -5 }}
    >
      <div className="flex items-center mb-4">
        <div className="p-3 rounded-lg bg-gray-800 mr-4 text-cyan-400">
          <IconContext.Provider value={{ size: "1.5em" }}>
            {IconComponent ? <IconComponent /> : <span>{"</>"}</span>}
          </IconContext.Provider>
        </div>
        <div>
          <h3 className="font-medium text-lg">{name}</h3>
          <p className="text-sm text-gray-400">Expertise: {level}%</p>
        </div>
      </div>
      <div className="w-full bg-gray-800 rounded-full h-2">
        <motion.div
          className="h-2 rounded-full bg-gradient-to-r from-cyan-400 to-purple-500"
          initial={{ width: 0 }}
          whileInView={{ width: `${level}%` }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.2 }}
        />
      </div>
    </motion.div>
  );
};

const Skills4 = ({ skills = [] }) => {
  return (
    <section id="skills" className="py-20 bg-gray-950">
      <div className="max-w-6xl mx-auto px-6">
        <motion.h2
          className="text-3xl md:text-4xl font-bold text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <span className="text-gray-400">My</span>{" "}
          <span className="text-cyan-400">Technical</span>{" "}
          <span className="text-purple-400">Skills</span>
        </motion.h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {skills.map((skill, i) => (
            <SkillCard
              key={i}
              name={skill.name}
              level={skill.level}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills4;
