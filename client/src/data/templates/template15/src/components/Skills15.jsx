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

const SkillCard = ({ name, level }) => {
  const iconKey = formatIconName(name);
  const IconComponent = SiIcons[iconKey];

  return (
    <motion.div
      className="bg-black/50 rounded-xl p-6 border-2 border-neon-blue/50 hover:border-neon-pink shadow-[0_0_10px_rgba(0,255,255,0.4)] transition-all will-change-transform-opacity"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: 0.1 }}
      whileHover={{ scale: 1.05 }}
    >
      <div className="flex items-center mb-4">
        <div className="p-3 rounded-lg bg-neon-blue/20 mr-4 text-neon-pink">
          <IconContext.Provider value={{ size: "2em" }}>
            {IconComponent ? <IconComponent /> : <span>{"</>"}</span>}
          </IconContext.Provider>
        </div>
        <div>
          <h3 className="font-['Orbitron'] text-xl text-neon-yellow">{name}</h3>
          <p className="text-sm text-neon-blue">{level}%</p>
        </div>
      </div>
      <div className="w-full bg-black/80 rounded-full h-3">
        <motion.div
          className="h-3 rounded-full bg-gradient-to-r from-neon-blue to-neon-pink"
          initial={{ width: 0 }}
          whileInView={{ width: `${level}%` }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, ease: "easeOut", delay: 0.2 }}
        />
      </div>
    </motion.div>
  );
};

const Skills15 = ({ skills = [] }) => {
  return (
    <section id="skills" className="py-24">
      <div className="max-w-6xl mx-auto px-6">
        <motion.h2
          className="text-4xl md:text-5xl font-['Orbitron'] font-bold text-center mb-16 will-change-transform-opacity"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          style={{
            background:
              "linear-gradient(to right, var(--neon-blue), var(--neon-pink))",
            WebkitBackgroundClip: "text",
            backgroundClip: "text",
            color: "var(--neon-blue)",
          }}
        >
          Technical Skills
        </motion.h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {skills.map((skill, i) => (
            <SkillCard key={i} name={skill.name} level={skill.level} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills15;
