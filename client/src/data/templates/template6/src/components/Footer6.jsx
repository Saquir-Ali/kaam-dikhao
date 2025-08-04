import { motion } from "framer-motion";
import { FiHeart } from "react-icons/fi";

const Footer6 = ({ social = [], name = "Your Name" }) => {
  return (
    <footer className="bg-gray-900/50 border-t border-gray-800 py-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col gap-y-4 md:flex-row md:items-center md:justify-between">
          
          {/* --- Attribution Line --- */}
          <motion.div
            className="text-center md:text-left"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <p className="text-gray-400 font-mono flex flex-wrap justify-center md:justify-start items-center gap-x-1 gap-y-1 text-sm sm:text-base">
              <span className="font-semibold">{name.toUpperCase()}'S PORTFOLIO — MADE WITH</span>
              <FiHeart className="text-pink-400 mx-1" aria-label="love" />
              <span>
                and{" "}
                <a
                  href="https://www.nextlayertech.in/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-cyan-400 underline hover:text-pink-400"
                  aria-label="Visit NextLayer website"
                >
                  NextLayer
                </a>
              </span>
            </p>
          </motion.div>
          
          {/* --- Social Links --- */}
          <motion.div
            className="flex flex-wrap justify-center md:justify-end items-center gap-x-4 gap-y-2"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            {social.map((item, i) => (
              <motion.a
                key={i}
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-cyan-400 transition-colors text-sm"
                whileHover={{ y: -3 }}
                aria-label={item.platform}
              >
                {item.platform}
              </motion.a>
            ))}
          </motion.div>
        </div>
      </div>
    </footer>
  );
};

export default Footer6;
