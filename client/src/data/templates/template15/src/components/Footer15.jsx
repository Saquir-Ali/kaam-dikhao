import { motion } from "framer-motion";
import * as FiIcons from "react-icons/fi";

const { FiHeart } = FiIcons;

const Footer15 = ({ name = "Anonymous" }) => {
  return (
    <footer className="bg-black/80 border-t-2 border-neon-blue/50 py-10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Attribution/Branding only (centered on all screens) */}
        <div className="flex flex-col items-center gap-y-6">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center w-full"
          >
            <p className="font-['Orbitron'] text-neon-blue flex flex-wrap justify-center items-center gap-x-1 gap-y-1 text-base sm:text-lg">
              <span className="font-semibold">{name}&apos;s Portfolio — Made with</span>
              <FiHeart className="text-neon-pink mx-1" aria-label="love" />
              <span>
                and{" "}
                <a
                  href="https://www.nextlayertech.in/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-neon-blue underline hover:text-neon-pink"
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
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-10 pt-8 border-t border-neon-blue/30 text-center text-xs sm:text-sm"
          style={{ color: "var(--neon-blue)" }}
        >
          <p>© {new Date().getFullYear()} All Rights Reserved</p>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer15;
