import { motion } from "framer-motion";

const SkillCard = ({ name, level, index }) => {
  return (
    <motion.div
      className="relative bg-[rgba(26,26,46,0.7)] backdrop-blur-md border border-[rgba(255,255,255,0.1)] rounded-xl p-5 shadow-lg hover:shadow-purple-500/30 transition-all group"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -8, scale: 1.02 }}
    >
      {/* Glow effect */}
      <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-purple-500/20 to-pink-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

      <div className="flex justify-between items-center mb-3">
        <h3 className="text-base sm:text-lg font-semibold text-white">
          {name}
        </h3>
        <span className="text-sm font-bold bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent">
          {level}%
        </span>
      </div>
      <div className="w-full h-2.5 bg-[rgba(255,255,255,0.05)] rounded-full overflow-hidden">
        <motion.div
          className="h-full bg-gradient-to-r from-purple-500 via-pink-500 to-blue-500 rounded-full"
          initial={{ width: 0 }}
          whileInView={{ width: `${level}%` }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, ease: "easeOut", delay: index * 0.1 }}
        />
      </div>
    </motion.div>
  );
};

const Skills14 = ({ skills = [] }) => {
  return (
    <section
      id="skills"
      className="scroll-mt-24 py-16 px-4 sm:px-8 md:px-16 lg:px-24 text-white"
    >
      <motion.div
        className="max-w-5xl mx-auto"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <div className="flex items-center gap-3 mb-10">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent">
            My Skills
          </h2>
          <div className="flex-1 h-px bg-gradient-to-r from-purple-500/50 via-pink-500/50 to-blue-500/50" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {skills.map((skill, index) => (
            <SkillCard
              key={index}
              name={skill.name}
              level={skill.level}
              index={index}
            />
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default Skills14;
