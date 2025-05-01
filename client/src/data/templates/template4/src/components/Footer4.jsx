import { motion } from "framer-motion";
import * as FiIcons from "react-icons/fi"; // Dynamic icon import
import { FaFileDownload, FaLink } from "react-icons/fa"; // Fallback icon

const platformIconMap = {
  github: FiIcons.FiGithub,
  linkedin: FiIcons.FiLinkedin,
  twitter: FiIcons.FiTwitter,
  email: FiIcons.FiMail,
};

const Footer4 = ({ social = [], name = "Your Name" }) => {
  // Render the correct icon for the given platform
  const renderIcon = (platform) => {
    const key = platform.toLowerCase().trim();
    return platformIconMap[key] || FaLink; // Return the icon or fallback icon
  };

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
            {social.map(({ platform, url }, index) => {
              const Icon = renderIcon(platform); // Dynamically choose icon
              const href = platform.toLowerCase() === "email" ? `mailto:${url}` : url;

              return (
                <a
                  key={index}
                  href={href}
                  target={platform === "email" ? "_self" : "_blank"}
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-cyan-400 transition-colors"
                  aria-label={platform}
                >
                  <Icon size={20} />
                </a>
              );
            })}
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
