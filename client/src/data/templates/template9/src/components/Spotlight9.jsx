import { motion } from "framer-motion";
import { FiCoffee, FiMusic, FiFeather, FiGlobe } from "react-icons/fi";

const highlights = [
  {
    icon: <FiMusic />,
    title: "Lo-fi lover",
    description: "I code best when there’s chillhop playing in the background.",
  },
  {
    icon: <FiFeather />,
    title: "Writer @ heart",
    description: "I love documenting ideas — blogs, zines, or even CLI notes.",
  },
  {
    icon: <FiGlobe />,
    title: "Internet Explorer",
    description:
      "Not the browser. I spend time exploring tools, docs, and APIs.",
  },
  {
    icon: <FiCoffee />,
    title: "Chai over Coffee",
    description: "A good cup of masala chai fixes everything (including bugs).",
  },
];

const Spotlight9 = () => {
  return (
    <section
      id="spotlight"
      className="bg-black text-white py-24 border-t border-neutral-800"
    >
      <div className="max-w-6xl mx-auto px-6">
        <motion.h2
          className="text-3xl md:text-4xl font-bold text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <span className="text-pink-500">Beyond the Code</span>
        </motion.h2>

        <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-8">
          {highlights.map((item, i) => (
            <motion.div
              key={i}
              className="bg-neutral-900 border border-neutral-800 p-6 rounded-xl text-center hover:shadow-pink-500/30 transition"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
            >
              <div className="text-pink-500 text-2xl mb-3">{item.icon}</div>
              <h4 className="text-lg font-semibold text-white">{item.title}</h4>
              <p className="text-sm text-gray-400 mt-2">{item.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Spotlight9;
