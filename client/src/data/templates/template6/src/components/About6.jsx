import { motion } from "framer-motion";

const About6 = ({ about = [] }) => {
  return (
    <section id="about" className="py-20 border-b border-gray-800">
      <div className="max-w-4xl mx-auto px-6">
        <motion.h2
          className="text-3xl md:text-4xl font-bold text-center mb-16 text-cyan-400 tracking-wider"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          WHO AM I?
        </motion.h2>

        <div className="space-y-8">
          {about.map((text, i) => (
            <motion.p
              key={i}
              className="text-gray-300 text-lg md:text-xl leading-relaxed"
              initial={{ opacity: 0, x: i % 2 === 0 ? -20 : 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <span className="text-cyan-400">▹</span> {text}
            </motion.p>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About6;
