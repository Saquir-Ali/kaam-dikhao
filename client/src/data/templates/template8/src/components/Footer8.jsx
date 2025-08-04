import { motion } from "framer-motion";
import { FiHeart } from "react-icons/fi";

const Footer8 = ({ name = "Your Name" }) => {
  return (
    <footer className="py-12 px-6 bg-black border-t border-gray-800/50">
      <div className="max-w-4xl mx-auto">
        <motion.div
          className="flex flex-col md:flex-row items-center justify-between gap-6"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="text-center md:text-left">
            <h3 className="text-xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-rose-500 to-violet-600">
              {name}
            </h3>
            <p className="text-gray-500 text-sm mt-2">
              Crafting digital experiences with passion
            </p>
            {/* Attribution with heart and NextLayer link */}
            <p className="mt-4 font-mono text-gray-400 flex flex-wrap items-center gap-1 justify-center md:justify-start text-sm">
              <span className="font-semibold">{name}&apos;s Portfolio — Made with</span>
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
          </div>
        </motion.div>

        <motion.div
          className="mt-12 pt-6 border-t border-gray-800/30 text-center text-gray-600 text-xs sm:text-sm"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <p>© {new Date().getFullYear()} All Rights Reserved</p>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer8;
