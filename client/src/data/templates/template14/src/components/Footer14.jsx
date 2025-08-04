import { motion } from "framer-motion";
import { FiHeart } from "react-icons/fi";

const Footer14 = ({ name = "Your Name" }) => {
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
        {/* Centered attribution line! */}
        <div className="flex flex-wrap justify-center items-center gap-x-1 gap-y-1 font-mono text-xs sm:text-sm">
          <span className="font-semibold">{name}&apos;s Portfolio — Made with</span>
          <FiHeart className="inline text-pink-400 mx-1" aria-label="love" />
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
        </div>
      </div>
    </motion.footer>
  );
};

export default Footer14;
