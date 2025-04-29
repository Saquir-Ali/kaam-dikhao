import { motion } from "framer-motion";
import { FiBriefcase } from "react-icons/fi";

const Experience3 = ({ experience = [], darkMode }) => {
  return (
    <section
      id="experience"
      className="py-20 bg-white dark:bg-gray-900 transition-colors duration-300"
    >
      <div className="max-w-4xl mx-auto px-6">
        <motion.h2
          className="text-3xl md:text-4xl font-bold text-center mb-16 dark:text-white"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          Professional{" "}
          <span className="text-indigo-600 dark:text-indigo-400 transition-colors duration-300">
            Experience
          </span>
        </motion.h2>

        <div className="relative">
          {/* Timeline line with animation */}
          <motion.div
            className="absolute left-8 top-0 h-full w-0.5 bg-gray-200 dark:bg-gray-700 transform -translate-x-1/2"
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          />

          {experience.map((job, i) => (
            <motion.div
              key={i}
              className="relative pl-16 pb-12 group"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{
                duration: 0.6,
                delay: i * 0.15,
                ease: "backOut",
              }}
            >
              {/* Animated timeline dot */}
              <motion.div
                className="absolute left-8 top-1 -ml-1.5 w-4 h-4 rounded-full bg-indigo-600 dark:bg-indigo-400 group-hover:scale-125 transition-transform border-2 border-white dark:border-gray-900"
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.4,
                  delay: 0.4 + i * 0.15,
                  type: "spring",
                  stiffness: 200,
                }}
              />

              <motion.div
                className="bg-gray-50 dark:bg-gray-800 p-6 rounded-lg shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1"
                whileHover={{ scale: 1.01 }}
              >
                <div className="flex items-start">
                  <motion.div
                    className="p-3 rounded-full bg-indigo-100 dark:bg-indigo-900/50 mr-4"
                    whileHover={{ rotate: 10 }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    <FiBriefcase className="text-indigo-600 dark:text-indigo-400 transition-colors duration-300" />
                  </motion.div>
                  <div>
                    <h3 className="text-xl font-bold dark:text-white transition-colors duration-300">
                      {job.role}
                    </h3>
                    <p className="text-indigo-600 dark:text-indigo-400 font-medium transition-colors duration-300">
                      {job.company}
                    </p>
                    <p className="text-sm text-gray-500 dark:text-gray-400 mt-1 transition-colors duration-300">
                      {job.time}
                    </p>
                  </div>
                </div>

                <ul className="mt-4 space-y-2 pl-2">
                  {job.achievements.map((achievement, j) => (
                    <motion.li
                      key={j}
                      className="flex items-start"
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{
                        duration: 0.4,
                        delay: 0.6 + i * 0.15 + j * 0.05,
                      }}
                    >
                      <span className="text-indigo-500 mr-2 transition-colors duration-300">
                        •
                      </span>
                      <span className="text-gray-700 dark:text-gray-300 transition-colors duration-300">
                        {achievement}
                      </span>
                    </motion.li>
                  ))}
                </ul>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience3;
