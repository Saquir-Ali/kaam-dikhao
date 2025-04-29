import { motion } from "framer-motion";
import { FiBriefcase } from "react-icons/fi";
// import { FiBriefcase } from "react-icons/fi";

const Experience4 = ({ experience = [] }) => {
  return (
    <section id="experience" className="py-20 bg-gray-950">
      <div className="max-w-4xl mx-auto px-6">
        <motion.h2
          className="text-3xl md:text-4xl font-bold text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <span className="text-gray-400">Professional</span>{" "}
          <span className="text-cyan-400">Experience</span>
        </motion.h2>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-8 top-0 h-full w-0.5 bg-gradient-to-b from-cyan-400 to-purple-500 transform -translate-x-1/2"></div>

          {experience.map((job, i) => (
            <motion.div
              key={i}
              className="relative pl-16 pb-12 group"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              {/* Timeline dot */}
              <div className="absolute left-8 top-1 -ml-1.5 w-4 h-4 rounded-full bg-cyan-400 group-hover:scale-125 transition-transform border-2 border-gray-950"></div>

              <div className="bg-gray-900 p-6 rounded-lg border border-gray-800 hover:border-cyan-400/30 transition-colors">
                <div className="flex items-start">
                  <div className="p-3 rounded-lg bg-gray-800 mr-4 text-cyan-400">
                    <FiBriefcase />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold">{job.role}</h3>
                    <p className="text-cyan-400 font-medium">{job.company}</p>
                    <p className="text-sm text-gray-400 mt-1">{job.time}</p>
                  </div>
                </div>

                <ul className="mt-4 space-y-3 pl-2">
                  {job.achievements.map((achievement, j) => (
                    <li key={j} className="flex items-start">
                      <span className="text-cyan-400 mr-2 mt-1">▹</span>
                      <span className="text-gray-300">{achievement}</span>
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

export default Experience4;
