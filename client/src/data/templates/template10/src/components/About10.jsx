import { motion } from "framer-motion";
import { FiChevronRight } from "react-icons/fi";

const aboutPoints = [
  {
    year: "2020",
    title: "Started Web Dev",
    description: "Built my first portfolio using plain HTML, CSS, and JS.",
  },
  {
    year: "2021",
    title: "Learned React",
    description: "Fell in love with components and started freelancing.",
  },
  {
    year: "2022",
    title: "Explored Backend",
    description: "Worked with Node, Firebase, and learned auth & APIs.",
  },
  {
    year: "2023",
    title: "UI/UX + 3D",
    description: "Shifted focus to animations, storytelling, and 3D scenes.",
  },
];

const About10 = () => {
  return (
    <section id="about" className="scroll-mt-20">
      <motion.h2
        className="text-3xl md:text-4xl font-bold mb-16 text-center"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <span className="text-transparent bg-gradient-to-r from-pink-500 via-fuchsia-500 to-purple-500 bg-clip-text">
          My Journey
        </span>
      </motion.h2>

      <div className="relative border-l border-neutral-700 pl-6 space-y-10">
        {aboutPoints.map((item, index) => (
          <motion.div
            key={index}
            className="relative group"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
          >
            {/* Floating Dot */}
            <div className="absolute -left-[14px] top-2 w-3 h-3 rounded-full bg-gradient-to-br from-pink-500 to-purple-500 animate-pulse" />

            {/* Card */}
            <div className="bg-neutral-900 border-l-4 border-gradient-to-b from-pink-500 to-purple-600 px-6 py-4 rounded-xl shadow-lg group-hover:shadow-pink-500/20 transition">
              <div className="flex items-center justify-between mb-1">
                <h3 className="text-lg font-bold text-white">{item.title}</h3>
                <span className="text-sm text-gray-400">{item.year}</span>
              </div>
              <p className="text-gray-300 text-sm">{item.description}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default About10;
