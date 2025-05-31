import { motion } from "framer-motion";
import { renderDynamicIcon } from "../../../../../../utils/iconUtils";

const Interests5 = ({ interests = [] }) => {
  return (
    <section id="interests" className="py-20 relative">
      <div className="max-w-6xl mx-auto px-6">
        <motion.h2
          className="text-3xl md:text-4xl font-bold text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <span className="text-gray-600">Personal</span>{" "}
          <span className="text-pink-500">Interests</span>
        </motion.h2>

        <div className="grid md:grid-cols-3 gap-8">
          {interests.map((interest, i) => (
            <motion.div
              key={i}
              className="border-gray-100 p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow text-center"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              whileHover={{ scale: 1.03 }}
            >
              <div className="mb-4">
                {renderDynamicIcon(interest.icon, "Fi", 48)}
              </div>
              <h3 className="text-xl font-bold mb-2 text-gray-800">
                {interest.title}
              </h3>
              <p className="text-gray-600">{interest.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Interests5;
