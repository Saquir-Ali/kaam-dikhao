import { motion } from "framer-motion";
import * as FiIcons from "react-icons/fi";
import * as SiIcons from "react-icons/si";
import { FaLink } from "react-icons/fa";

const iconMap = {
  github: FiIcons.FiGithub,
  linkedin: FiIcons.FiLinkedin,
  email: FiIcons.FiMail,
  twitter: FiIcons.FiTwitter,
  // Add more feather mappings if needed
};

const renderIcon = (platform) => {
  if (!platform) return FaLink;

  const key = platform.toLowerCase().trim();

  // 1. Try feather icons
  if (iconMap[key]) return iconMap[key];

  // 2. Try Simple Icons
  const pascalCase = key
    .split(/[\s-_]+/)
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join("");
  const simpleIconName = "Si" + pascalCase;

  if (SiIcons[simpleIconName]) {
    return SiIcons[simpleIconName];
  }

  // 3. Fallback
  return FaLink;
};

const Contact8 = ({ social, email }) => {
  return (
    <section id="contact" className="py-20 px-6 bg-black/50 relative">
      <div className="max-w-4xl mx-auto">
        <motion.h2
          className="text-4xl font-bold mb-16 text-center text-transparent bg-clip-text bg-gradient-to-r from-rose-500 to-violet-600"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          Get In Touch
        </motion.h2>

        <div className="grid md:grid-cols-2 gap-12">
          <motion.form
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="space-y-6"
          >
            <div>
              <label className="block text-rose-400 mb-2">Name</label>
              <input
                type="text"
                className="w-full bg-gray-900 border border-gray-800 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-rose-400 transition-colors"
              />
            </div>
            <div>
              <label className="block text-rose-400 mb-2">Email</label>
              <input
                type="email"
                className="w-full bg-gray-900 border border-gray-800 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-rose-400 transition-colors"
              />
            </div>
            <div>
              <label className="block text-rose-400 mb-2">Message</label>
              <textarea
                rows="5"
                className="w-full bg-gray-900 border border-gray-800 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-rose-400 transition-colors"
              ></textarea>
            </div>
            <motion.button
              type="submit"
              className="w-full px-6 py-3 bg-gradient-to-r from-rose-600 to-violet-600 text-white rounded-lg font-medium hover:opacity-90 transition-opacity"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              Send Message
            </motion.button>
          </motion.form>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="space-y-8"
          >
            <div>
              <h3 className="text-2xl font-bold mb-6 text-gray-300">
                Contact Info
              </h3>
              <p className="text-gray-400 mb-4">
                <span className="text-rose-400">Email:</span> {email}
              </p>
            </div>

            <div>
              <h3 className="text-2xl font-bold mb-6 text-gray-300">
                Follow Me
              </h3>
              <div className="grid grid-cols-2 gap-4">
                {social.map((item, index) => {
                  const Icon = renderIcon(item.platform);
                  return (
                    <motion.a
                      key={index}
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-3 p-4 bg-gray-900/50 rounded-lg border border-gray-800 hover:border-cyan-400/50 transition-colors"
                      whileHover={{ y: -5 }}
                    >
                      <Icon className="text-rose-400" />
                      <span className="text-gray-300 capitalize">
                        {item.platform}
                      </span>
                    </motion.a>
                  );
                })}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact8;
