import { motion } from "framer-motion";
import { FiBriefcase } from "react-icons/fi";

const Experience8 = ({ experience = [] }) => {
  return (
    <section id="experience" className="py-20 px-6 bg-black/50 relative">
      <div className="max-w-4xl mx-auto">
        <motion.h2
          className="text-4xl font-bold mb-16 text-center text-transparent bg-clip-text bg-gradient-to-r from-rose-500 to-violet-600"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          Work Experience
        </motion.h2>

        <div className="space-y-12 relative">
          {/* Timeline line */}
          <div className="absolute left-8 top-0 h-full w-0.5 bg-gradient-to-b from-rose-500 to-violet-600"></div>

          {experience.map((job, i) => (
            <motion.div
              key={i}
              className="relative pl-16"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.2 }}
            >
              {/* Timeline dot */}
              <div className="absolute left-8 top-1 -ml-2 w-4 h-4 rounded-full bg-rose-400 border-2 border-black"></div>

              <div className="bg-gray-900/50 p-6 rounded-xl border border-gray-800 hover:border-rose-400/50 transition-colors backdrop-blur-sm">
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-lg bg-black border border-rose-400/30 text-rose-400">
                    <FiBriefcase />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-100">
                      {job.role}
                    </h3>
                    <p className="text-rose-400 font-medium">{job.company}</p>
                    <p className="text-sm text-gray-400 mt-1">{job.time}</p>
                    <ul className="mt-4 space-y-2">
                      {job.achievements.map((achievement, j) => (
                        <li key={j} className="flex items-start">
                          <span className="text-rose-400 mr-2">▹</span>
                          <span className="text-gray-300">{achievement}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience8;
