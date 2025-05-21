import { motion } from "framer-motion";

const Skills8 = ({ skills = [] }) => {
  return (
    <section id="skills" className="py-20 px-6 bg-black/50 relative">
      <div className="max-w-6xl mx-auto">
        <motion.h2
          className="text-4xl font-bold mb-16 text-center text-transparent bg-clip-text bg-gradient-to-r from-rose-500 to-violet-600"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          My Skills
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <div className="relative h-64 w-64 mx-auto">
            {/* Radar Chart Placeholder */}
            <div className="absolute inset-0 rounded-full border-2 border-rose-400/30"></div>
            <div className="absolute inset-8 rounded-full border-2 border-rose-400/30"></div>
            <div className="absolute inset-16 rounded-full border-2 border-rose-400/30"></div>
            {skills.map((skill, i) => (
              <motion.div
                key={i}
                className="absolute w-3 h-3 rounded-full bg-rose-400"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                style={{
                  left: `50%`,
                  top: `50%`,
                  transform: `translate(-50%, -50%) rotate(${
                    (i * 360) / skills.length
                  }deg) translateY(-80px)`,
                }}
              />
            ))}
          </div>

          <div className="space-y-6">
            {skills.map((skill, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
              >
                <div className="flex justify-between mb-2">
                  <span className="font-mono text-rose-400">{skill.name}</span>
                  <span className="font-mono text-gray-400">
                    {skill.level}%
                  </span>
                </div>
                <div className="w-full bg-gray-900 rounded-full h-2 overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.level}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: i * 0.2 }}
                    className="h-full bg-gradient-to-r from-rose-500 to-violet-600 rounded-full"
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills8;
