import { renderDynamicIcon } from "../../../../../../utils/iconUtils";
import { motion } from "framer-motion";

const Expertise5 = ({ expertise = [] }) => {
  return (
    <section id="expertise" className="relative py-20">
      <div className="max-w-6xl mx-auto px-6">
        <motion.h2
          className="text-3xl md:text-4xl font-bold text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <span className="text-gray-600">My</span>{" "}
          <span className="text-pink-500">Expertise</span>
        </motion.h2>

        <div className="grid md:grid-cols-3 gap-8">
          {expertise.map((item, i) => (
            <motion.div
              key={i}
              className="p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow border border-gray-100"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              whileHover={{ y: -10 }}
            >
              <div className="text-4xl mb-4">
                {renderDynamicIcon(item.icon, "Fi", 36)}
              </div>
              <h3 className="text-xl font-bold mb-2 text-gray-800">
                {item.name}
              </h3>
              <p className="text-gray-600">{item.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Expertise5;
