import { motion } from "framer-motion";
import * as FiIcons from "react-icons/fi"; // Dynamic icon import
import { FaFileDownload, FaLink } from "react-icons/fa"; // Fallback icon

const platformIconMap = {
  github: FiIcons.FiGithub,
  linkedin: FiIcons.FiLinkedin,
  twitter: FiIcons.FiTwitter,
  email: FiIcons.FiMail,
};

const Footer3 = ({ social = [], resumeUrl = "#" }) => {
  const renderIcon = (platform) => {
    const key = platform.toLowerCase().trim();
    return platformIconMap[key] || FaLink;
  };

  return (
    <footer
      id="contact"
      className="bg-gray-100 dark:bg-gray-800 text-gray-800 dark:text-white py-16 relative z-10"
    >
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          className="grid md:grid-cols-2 gap-12"
          initial={{ opacity: 1, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <div>
            <h3 className="text-2xl font-bold mb-6">Get In Touch</h3>
            <p className="text-gray-600 dark:text-gray-300 max-w-md mb-8">
              I'm currently looking for new opportunities. Whether you have a
              question or just want to say hi, I'll do my best to get back to
              you!
            </p>

            {social.find((s) => s.platform.toLowerCase() === "email") && (
              <motion.a
                href={`mailto:${
                  social.find((s) => s.platform.toLowerCase() === "email").url
                }`}
                className="inline-flex items-center px-6 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <FiIcons.FiMail className="mr-2" />
                Say Hello
              </motion.a>
            )}
          </div>

          <div>
            <h4 className="text-xl font-semibold mb-6">Connect With Me</h4>
            <div className="flex space-x-4 mb-8">
              {social.map(({ platform, url }, i) => {
                const Icon = renderIcon(platform);
                const isEmail = platform.toLowerCase() === "email";
                const href = isEmail ? `mailto:${url}` : url;

                return (
                  <motion.a
                    key={i}
                    href={href}
                    target={isEmail ? "_self" : "_blank"}
                    rel="noopener noreferrer"
                    className="w-12 h-12 flex items-center justify-center bg-gray-200 dark:bg-gray-700 rounded-full hover:bg-indigo-600 dark:hover:bg-indigo-600 transition-colors text-xl"
                    aria-label={platform}
                    whileHover={{ y: -3 }}
                  >
                    <Icon />
                  </motion.a>
                );
              })}
            </div>

            <div>
              <h5 className="text-lg font-medium mb-4">Want my resume?</h5>
              <motion.a
                href={resumeUrl}
                className="inline-flex items-center px-6 py-3 border border-gray-300 dark:border-gray-600 text-gray-600 dark:text-gray-300 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <FaFileDownload className="mr-2" />
                Download Resume
              </motion.a>
            </div>
          </div>
        </motion.div>

        <div className="border-t border-gray-300 dark:border-gray-700 mt-12 pt-8 text-center text-gray-500 dark:text-gray-400">
          <p>© {new Date().getFullYear()} All rights reserved</p>
          <p className="mt-2 text-sm">Built with React & Tailwind CSS</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer3;
