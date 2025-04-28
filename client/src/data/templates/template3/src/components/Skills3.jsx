import { motion } from "framer-motion";

const SkillBar = ({ name, level }) => {
  return (
    <div className="mb-6">
      <div className="flex justify-between items-center mb-2">
        <span className="font-mono font-medium text-gray-700 dark:text-gray-300">
          {name}
        </span>
        <span className="text-sm text-gray-500 dark:text-gray-400">
          {level}%
        </span>
      </div>
      <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2.5">
        <motion.div
          className="bg-gradient-to-r from-indigo-500 to-purple-600 h-2.5 rounded-full"
          initial={{ width: 0 }}
          whileInView={{ width: `${level}%` }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.2 }}
        />
      </div>
    </div>
  );
};

const Skills3 = ({ skills = [] }) => {
  return (
    <section id="skills" className="py-20 bg-white dark:bg-gray-900">
      <div className="max-w-5xl mx-auto px-6">
        <motion.h2
          className="text-3xl md:text-4xl font-bold text-center mb-16 dark:text-white"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          My{" "}
          <span className="text-indigo-600 dark:text-indigo-400">
            Technical Skills
          </span>
        </motion.h2>

        <div className="grid md:grid-cols-2 gap-8">
          <div>
            <h3 className="text-xl font-semibold mb-6 text-gray-700 dark:text-gray-300">
              Frontend
            </h3>
            {skills.slice(0, Math.ceil(skills.length / 2)).map((skill, i) => (
              <SkillBar key={i} name={skill.name} level={skill.level} />
            ))}
          </div>
          <div>
            <h3 className="text-xl font-semibold mb-6 text-gray-700 dark:text-gray-300">
              Backend & DevOps
            </h3>
            {skills.slice(Math.ceil(skills.length / 2)).map((skill, i) => (
              <SkillBar key={i} name={skill.name} level={skill.level} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills3;
