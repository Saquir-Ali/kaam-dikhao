import { motion } from "framer-motion";
import { FiHeart } from "react-icons/fi";

const Footer5 = ({ social = [], name = "Your Name" }) => {
  return (
    <footer className="relative z-20 bg-gray-600 text-gray-100 py-8 md:py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Responsive flex */}
        <div className="flex flex-col gap-y-4 md:flex-row md:items-center md:justify-between">
          {/* Copyright - always on its own line on mobile */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center md:text-left"
          >
            <p className="font-medium break-words text-sm sm:text-base">
              © {new Date().getFullYear()} {name}. All rights reserved.
            </p>
          </motion.div>

          {/* Attribution Line - responsive! */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="flex flex-wrap justify-center md:justify-end items-center gap-1 text-sm sm:text-base"
          >
            <span className="font-medium">
              {name}
              {"’s Portfolio — Made with"}
            </span>
            <FiHeart className="inline text-pink-400 mx-1" aria-label="love" />
            <span className="font-medium">
              and{" "}
              <a
                href="https://www.nextlayertech.in/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-cyan-300 underline hover:text-pink-400"
                aria-label="Visit NextLayer website"
              >
                NextLayer
              </a>
            </span>
          </motion.div>
        </div>
      </div>
    </footer>
  );
};

export default Footer5;
