import { motion } from "framer-motion";
import * as FiIcons from "react-icons/fi";

const { FiHeart } = FiIcons;

const Footer4 = ({ name = "Alex Carter" }) => {
  return (
    <footer className="bg-gray-900 border-t border-gray-800 py-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Centered attribution line */}
        <div className="flex flex-col items-center gap-y-4">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center w-full"
          >
            <p className="font-mono text-gray-400 flex flex-wrap justify-center items-center gap-x-1 gap-y-1 text-sm sm:text-base">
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
          </motion.div>
        </div>

        {/* Copyright */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="mt-8 pt-8 border-t border-gray-800 text-center text-gray-500 text-xs sm:text-sm"
        >
          <p>© {new Date().getFullYear()} All Rights Reserved</p>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer4;
