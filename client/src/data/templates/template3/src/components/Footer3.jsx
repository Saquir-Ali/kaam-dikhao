import { motion } from "framer-motion";
import * as FiIcons from "react-icons/fi"; // Dynamic icon import
import { FaFileDownload, FaLink } from "react-icons/fa"; // Fallback icon

const { FiHeart } = FiIcons;

const platformIconMap = {
  github: FiIcons.FiGithub,
  linkedin: FiIcons.FiLinkedin,
  twitter: FiIcons.FiTwitter,
  email: FiIcons.FiMail,
};

const Footer3 = ({ social = [], resumeUrl = "#", email = "", name = "Your Name" }) => {
  const renderIcon = (platform) => {
    const key = platform.toLowerCase().trim();
    return platformIconMap[key] || FaLink;
  };

  return (
    <footer id="contact" className="bg-gray-900 text-white py-16 relative z-10">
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
            <p className="text-gray-300 max-w-md mb-8">
              I'm currently looking for new opportunities. Whether you have a
              question or just want to say hi, I'll do my best to get back to
              you!
            </p>

            {/* Fix logic here: show 'Say Hello' button if email is valid */}
            {email && email.toLowerCase() !== "email" && (
              <motion.a
                href={`mailto:${email}`}
                className="inline-flex items-center px-6 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                aria-label="Send Email"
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
                    className="w-12 h-12 flex items-center justify-center bg-gray-700 rounded-full hover:bg-indigo-600 transition-colors text-xl"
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
                className="inline-flex items-center px-6 py-3 border border-gray-600 text-gray-300 rounded-lg hover:bg-gray-700 transition-colors"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                aria-label="Download Resume"
              >
                <FaFileDownload className="mr-2" />
                Download Resume
              </motion.a>
            </div>
          </div>
        </motion.div>

        {/* === Attribution Line from Footer4 with brand, heart icon & NextLayer link === */}
        <motion.div
          className="flex flex-col items-center gap-y-4 mt-12"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <motion.div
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

          {/* Copyright */}
          <motion.div
            className="pt-8 border-t border-gray-700 text-center text-gray-500 text-xs sm:text-sm w-full"
          >
            <p>© {new Date().getFullYear()} All Rights Reserved</p>
            <p className="mt-1 text-xs opacity-70">Built with React & Tailwind CSS</p>
          </motion.div>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer3;
