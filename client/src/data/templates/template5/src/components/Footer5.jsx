import { motion } from "framer-motion";
import { FiHeart } from "react-icons/fi";

const Footer5 = ({ social = [], name }) => {
  return (
    <footer className="relative z-20 bg-gray-600 text-gray-100 py-12">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mb-4 md:mb-0"
          >
            <p className="font-medium">
              © {new Date().getFullYear()} {name}. All rights reserved.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="flex items-center space-x-2"
          >
            <span>Made with</span>
            <FiHeart className="text-pink-400" />
            <span>by {name}</span>
          </motion.div>
        </div>
      </div>
    </footer>
  );
};

export default Footer5;
