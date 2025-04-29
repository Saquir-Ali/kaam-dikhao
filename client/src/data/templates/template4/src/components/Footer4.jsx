import { motion } from "framer-motion";
import { FiGithub, FiLinkedin, FiTwitter, FiMail } from "react-icons/fi";

const Footer4 = ({ social }) => {
  return (
    <footer className="bg-gray-900 border-t border-gray-800 py-8">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mb-4 md:mb-0"
          >
            <p className="font-mono text-gray-400">
              Designed & Built by {name}
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="flex space-x-6"
          >
            <a
              href={social.github}
              className="text-gray-400 hover:text-cyan-400 transition-colors"
            >
              <FiGithub size={20} />
            </a>
            <a
              href={social.linkedin}
              className="text-gray-400 hover:text-cyan-400 transition-colors"
            >
              <FiLinkedin size={20} />
            </a>
            <a
              href={social.twitter}
              className="text-gray-400 hover:text-cyan-400 transition-colors"
            >
              <FiTwitter size={20} />
            </a>
            <a
              href={`mailto:${social.email}`}
              className="text-gray-400 hover:text-cyan-400 transition-colors"
            >
              <FiMail size={20} />
            </a>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="mt-8 pt-8 border-t border-gray-800 text-center text-gray-500 text-sm"
        >
          <p>© {new Date().getFullYear()} All Rights Reserved</p>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer4;
