import { motion } from "framer-motion";
import { FiCode, FiLayers, FiUsers } from "react-icons/fi";

const capabilities = [
  {
    icon: <FiCode size={24} />,
    title: "Frontend Development",
    description:
      "Building responsive and performant UIs using React, Tailwind CSS, and reusable components.",
  },
  {
    icon: <FiLayers size={24} />,
    title: "Backend & APIs",
    description:
      "Creating secure REST APIs with Node.js and MongoDB, and integrating with frontend apps.",
  },
  {
    icon: <FiUsers size={24} />,
    title: "Team Collaboration",
    description:
      "Using Git, GitHub, and agile workflows to contribute effectively in team projects.",
  },
];

const WhatICanDo7 = () => {
  return (
    <section
      id="whatican"
      className="bg-black text-white py-20 border-t border-gray-800"
    >
      <div className="max-w-6xl mx-auto px-6">
        <motion.h2
          className="text-3xl md:text-4xl font-bold text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <span className="text-green-400">What I Can Do</span>
        </motion.h2>

        <div className="grid md:grid-cols-3 gap-10">
          {capabilities.map((item, i) => (
            <motion.div
              key={i}
              className="bg-gray-900 border border-gray-800 p-6 rounded-xl shadow hover:shadow-md transition"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
            >
              <div className="flex items-center gap-4 mb-4 text-green-400">
                <div className="p-3 bg-green-400/10 rounded-full">
                  {item.icon}
                </div>
                <h4 className="text-lg font-bold text-white">{item.title}</h4>
              </div>
              <p className="text-sm text-gray-400 leading-relaxed">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhatICanDo7;
