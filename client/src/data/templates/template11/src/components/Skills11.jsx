import { motion } from "framer-motion";

const SkillNode = ({ name, level }) => {
  const glow =
    level >= 85
      ? "shadow-cyan-400"
      : level >= 70
      ? "shadow-magenta-500"
      : "shadow-purple-500";

  return (
    <motion.div
      className={`relative bg-black border border-cyan-700/20 text-cyan-300 px-4 py-3 rounded-md text-sm font-mono text-center hover:border-magenta-500 hover:shadow-md ${glow} transition-all duration-300`}
      whileHover={{ scale: 1.05 }}
    >
      <div className="z-10">{name}</div>
      <div className="absolute bottom-1 right-2 text-xs text-magenta-400 opacity-70">
        [{level}%]
      </div>
    </motion.div>
  );
};

const Skills11 = ({ skills = [] }) => {
  return (
    <section id="skills" className="scroll-mt-20">
      <motion.h2
        className="text-xl md:text-2xl font-mono text-cyan-200 mb-6"
        initial={{ opacity: 0, x: -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        /scan.skills
      </motion.h2>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 relative isolate">
        {/* Animated Scan Line */}
        <motion.div
          className="absolute left-0 right-0 top-0 h-[2px] bg-gradient-to-r from-cyan-500/10 via-magenta-400/30 to-cyan-500/10 blur-md animate-pulse"
          initial={{ y: 0 }}
          animate={{ y: "100%" }}
          transition={{ repeat: Infinity, duration: 4, ease: "linear" }}
        />

        {skills.map((skill, i) => (
          <SkillNode key={i} name={skill.name} level={skill.level} />
        ))}
      </div>
    </section>
  );
};

export default Skills11;
