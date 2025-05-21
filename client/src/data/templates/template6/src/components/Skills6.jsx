import { motion } from "framer-motion";

const Skills6 = ({ skills = [] }) => {
  return (
    <section id="skills" className="py-20 border-b border-gray-800">
      <div className="max-w-6xl mx-auto px-6">
        <motion.h2
          className="text-3xl md:text-4xl font-bold text-center mb-16 text-cyan-400 tracking-wider"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          TECHNICAL TOOLBOX
        </motion.h2>

        {/* Flex container with wrapping and justification */}
        <div className="flex flex-wrap justify-center gap-6">
          {skills.map((skill, i) => (
            <motion.div
              key={i}
              className="group relative"
              style={{
                // Flexible width that maintains square aspect ratio
                width: "calc(50% - 12px)", // 2 cols by default
                minWidth: "120px",
                maxWidth: "200px",
              }}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: i * 0.05 }}
            >
              <div className="aspect-square bg-gray-900/50 rounded-xl border border-gray-800 group-hover:border-cyan-400/50 transition-colors p-4 flex flex-col items-center justify-center w-full">
                <div className="text-4xl mb-3">{skill.icon}</div>
                <h3 className="font-mono text-sm text-center">{skill.name}</h3>

                {/* Visual indicator - dot system */}
                <div className="mt-2 flex space-x-1">
                  {[...Array(5)].map((_, idx) => (
                    <div
                      key={idx}
                      className={`w-2 h-2 rounded-full ${
                        idx < Math.ceil(skill.level / 20)
                          ? "bg-cyan-400"
                          : "bg-gray-700"
                      }`}
                    />
                  ))}
                </div>
              </div>

              {/* Hover tooltip */}
              <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                <div className="bg-gray-800 px-2 py-1 rounded text-xs text-cyan-400 whitespace-nowrap">
                  {skill.level}% mastery
                  <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 translate-y-1 w-2 h-2 bg-gray-800 rotate-45" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills6;
