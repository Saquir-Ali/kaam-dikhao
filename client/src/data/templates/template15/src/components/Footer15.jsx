import { motion } from "framer-motion";
import * as FiIcons from "react-icons/fi";
import { FaLink } from "react-icons/fa";

const platformIconMap = {
  github: FiIcons.FiGithub,
  linkedin: FiIcons.FiLinkedin,
  twitter: FiIcons.FiTwitter,
  email: FiIcons.FiMail,
};

const Footer15 = ({ social = [], name = "Anonymous" }) => {
  const renderIcon = (platform) => {
    const key = platform.toLowerCase().trim();
    return platformIconMap[key] || FaLink;
  };

  return (
    <footer className="bg-black/80 border-t-2 border-neon-blue/50 py-10">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-6 md:mb-0"
          >
            <p className="font-['Orbitron'] text-neon-blue">
              Coded with 💾 by {name}
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex space-x-8"
          >
            {social.map(({ platform, url }, index) => {
              const Icon = renderIcon(platform);
              const href =
                platform.toLowerCase() === "email" ? `mailto:${url}` : url;

              return (
                <a
                  key={index}
                  href={href}
                  target={platform === "email" ? "_self" : "_blank"}
                  rel="noopener noreferrer"
                  className="text-neon-blue hover:text-neon-pink transition-colors transform hover:scale-110"
                  aria-label={platform}
                >
                  <Icon size={22} />
                </a>
              );
            })}
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-10 pt-8 border-t border-neon-blue/30 text-center"
          style={{ color: "var(--neon-blue)" }}
        >
          <p>© {new Date().getFullYear()} All Rights Reserved</p>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer15;
