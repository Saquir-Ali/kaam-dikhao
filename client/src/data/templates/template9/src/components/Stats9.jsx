import { motion } from "framer-motion";
import { FiTrendingUp, FiBookOpen, FiCode, FiUsers } from "react-icons/fi";

const stats = [
  {
    icon: <FiCode size={24} />,
    label: "Projects Completed",
    value: "25+",
    glow: "from-purple-600 to-pink-500",
  },
  {
    icon: <FiTrendingUp size={24} />,
    label: "GitHub Stars",
    value: "1.2k",
    glow: "from-green-400 to-teal-300",
  },
  {
    icon: <FiUsers size={24} />,
    label: "Collaborators",
    value: "10+",
    glow: "from-yellow-500 to-orange-400",
  },
  {
    icon: <FiBookOpen size={24} />,
    label: "Blog Reads",
    value: "15k+",
    glow: "from-cyan-400 to-blue-500",
  },
];

const Stats9 = () => {
  return (
    <section className="bg-black text-white py-20 border-t border-neutral-800">
      <div className="max-w-6xl mx-auto px-6 text-center">
        <motion.h2
          className="text-3xl md:text-4xl font-bold mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <span className="text-pink-500">Stats & Highlights</span>
        </motion.h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((item, index) => (
            <motion.div
              key={index}
              className={`bg-gradient-to-br ${item.glow} p-6 rounded-xl shadow-lg flex flex-col items-center justify-center text-white`}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <div className="mb-3">{item.icon}</div>
              <h3 className="text-2xl font-extrabold">{item.value}</h3>
              <p className="text-sm text-white/90 mt-1">{item.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stats9;
