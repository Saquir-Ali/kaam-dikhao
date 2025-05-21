// Footer14.js
import { motion } from "framer-motion";

const Footer14 = ({ name }) => {
  const year = new Date().getFullYear();

  return (
    <motion.footer
      className="py-8 px-4 sm:px-8 md:px-16 lg:px-24 text-sm text-gray-400 text-center border-t border-[rgba(255,255,255,0.1)] bg-[rgba(26,26,46,0.7)] backdrop-blur-md"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
    >
      <div className="max-w-5xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <p>
            © {year} <span className="text-white font-semibold">{name}</span>.
            All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <p className="text-xs text-gray-600">Designed with 💜 by {name}</p>
          </div>
        </div>
      </div>
    </motion.footer>
  );
};

export default Footer14;
