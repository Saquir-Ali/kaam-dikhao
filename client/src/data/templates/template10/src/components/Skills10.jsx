import { motion } from "framer-motion";

const getGradient = (level) => {
  if (level >= 85) return "from-pink-500 to-purple-500";
  if (level >= 70) return "from-yellow-400 to-orange-500";
  return "from-blue-400 to-cyan-500";
};

const SkillCircle = ({ name, level }) => {
  return (
    <motion.div
      className="flex flex-col items-center justify-center text-center space-y-3"
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4 }}
    >
      {/* Radial Level Ring */}
      <div className="relative w-24 h-24">
        <svg className="w-full h-full transform -rotate-90">
          <circle
            cx="50%"
            cy="50%"
            r="38"
            stroke="gray"
            strokeWidth="8"
            fill="none"
            className="opacity-20"
          />
          <circle
            cx="50%"
            cy="50%"
            r="38"
            strokeLinecap="round"
            strokeWidth="8"
            fill="none"
            strokeDasharray={240}
            strokeDashoffset={240 - (level / 100) * 240}
            className={`stroke-gradient-${level}`}
            style={{
              stroke: `url(#grad-${name})`,
            }}
          />
          <defs>
            <linearGradient
              id={`grad-${name}`}
              x1="0%"
              y1="0%"
              x2="100%"
              y2="100%"
            >
              <stop offset="0%" stopColor="var(--tw-gradient-from)" />
              <stop offset="100%" stopColor="var(--tw-gradient-to)" />
            </linearGradient>
          </defs>
        </svg>
        <div className="absolute inset-0 flex items-center justify-center text-sm font-semibold text-white">
          {level}%
        </div>
      </div>

      {/* Label */}
      <span
        className={`text-sm font-mono text-white bg-gradient-to-r ${getGradient(
          level
        )} px-4 py-1 rounded-full shadow-md shadow-pink-500/10`}
      >
        {name}
      </span>
    </motion.div>
  );
};

const Skills10 = ({ skills = [] }) => {
  return (
    <section id="skills" className="scroll-mt-20">
      <motion.h2
        className="text-3xl md:text-4xl font-bold text-center mb-16"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <span className="text-transparent bg-gradient-to-r from-pink-500 via-fuchsia-500 to-purple-500 bg-clip-text">
          Skills Overview
        </span>
      </motion.h2>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-10 place-items-center">
        {skills.map((skill, i) => (
          <SkillCircle key={i} name={skill.name} level={skill.level} />
        ))}
      </div>
    </section>
  );
};

export default Skills10;
