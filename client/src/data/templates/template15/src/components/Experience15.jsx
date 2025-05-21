import { motion } from "framer-motion";
import { FiBriefcase } from "react-icons/fi";

const Experience15 = ({ experience = [] }) => {
  return (
    <section id="experience" className="py-24">
      <div className="max-w-4xl mx-auto px-6">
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
          Professional Experience
        </motion.h2>

        <div className="relative">
          <div className="absolute left-8 top-0 h-full w-1 bg-gradient-to-b from-neon-pink to-neon-blue"></div>

          {experience.map((job, i) => (
            <motion.div
              key={i}
              className="relative pl-16 pb-12 group"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
            >
              <div className="absolute left-8 top-1 -ml-2 w-5 h-5 rounded-full bg-neon-green group-hover:scale-125 transition-transform border-2 border-black"></div>

              <div className="bg-black/50 p-6 rounded-xl border-2 border-neon-blue/50 hover:border-neon-pink shadow-[0_0_10px_rgba(0,255,255,0.4)] transition-all">
                <div className="flex items-start">
                  <div className="p-3 rounded-lg bg-neon-blue/20 mr-4 text-neon-pink">
                    <FiBriefcase />
                  </div>
                  <div>
                    <h3 className="text-2xl font-['Orbitron'] text-neon-yellow">
                      {job.role}
                    </h3>
                    <p className="text-neon-blue font-medium">{job.company}</p>
                    <p className="text-sm text-neon-blue mt-1">{job.time}</p>
                  </div>
                </div>

                <ul className="mt-4 space-y-3 pl-2">
                  {job.achievements.map((achievement, j) => (
                    <li key={j} className="flex items-start">
                      <span className="text-neon-pink mr-2 mt-1">▹</span>
                      <span style={{ color: "var(--neon-blue)" }}>
                        {achievement}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience15;
