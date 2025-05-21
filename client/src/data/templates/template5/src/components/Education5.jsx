import { motion } from "framer-motion";
import { FiBook } from "react-icons/fi";

const Education5 = ({ education = [] }) => {
  return (
    <section id="education" className="relative py-20">
      <div className="max-w-4xl mx-auto px-6">
        <motion.h2
          className="text-3xl md:text-4xl font-bold text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <span className="text-gray-600">My</span>{" "}
          <span className="text-pink-500">Education</span>
        </motion.h2>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-8 top-0 h-full w-0.5 bg-gradient-to-b from-pink-300 to-purple-300 transform -translate-x-1/2"></div>

          {education.map((edu, i) => (
            <motion.div
              key={i}
              className="relative pl-16 pb-12 group"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              {/* Timeline dot */}
              <div className="absolute left-8 top-1 -ml-1.5 w-4 h-4 rounded-full bg-pink-500 group-hover:scale-125 transition-transform border-2 border-white"></div>

              <div className="p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow border border-gray-100">
                <div className="flex items-start">
                  <div className="p-3 rounded-lg bg-pink-100 text-pink-500 mr-4">
                    <FiBook />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-800">
                      {edu.institution}
                    </h3>
                    <p className="text-pink-500 font-medium">{edu.degree}</p>
                    <p className="text-sm text-gray-500 mt-1">{edu.period}</p>
                  </div>
                </div>

                <ul className="mt-4 space-y-2 pl-2">
                  {edu.highlights.map((highlight, j) => (
                    <li key={j} className="flex items-start">
                      <span className="text-pink-400 mr-2 mt-1">•</span>
                      <span className="text-gray-600">{highlight}</span>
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

export default Education5;
