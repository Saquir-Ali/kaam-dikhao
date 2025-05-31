import { motion } from "framer-motion";
import * as FiIcons from "react-icons/fi";
import * as SiIcons from "react-icons/si";
import { FaLink } from "react-icons/fa";

// Optional: Add specific non-Feather icons like Dribbble
import { FaDribbble } from "react-icons/fa";

// Custom Feather map for known platforms
const iconMap = {
  github: FiIcons.FiGithub,
  instagram: FiIcons.FiInstagram,
  email: FiIcons.FiMail,
  dribbble: FaDribbble, // Manually added since not in Fi/Si sets
};

// Dynamic icon resolver
const renderIcon = (platform) => {
  if (!platform) return FaLink;

  const key = platform.toLowerCase().trim();

  // 1. Try known icons
  if (iconMap[key]) return iconMap[key];

  // 2. Try Simple Icons (SiX)
  const pascalCase = key
    .split(/[\s-_]+/)
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join("");
  const simpleIconName = "Si" + pascalCase;

  if (SiIcons[simpleIconName]) return SiIcons[simpleIconName];

  // 3. Fallback
  return FaLink;
};

const Contact5 = ({ social = [], email }) => {
  return (
    <section id="contact" className="py-20 relative">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          className="grid md:grid-cols-2 gap-12 items-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <div>
            <h3 className="text-3xl font-bold mb-6">
              <span className="text-gray-600">Let's</span>{" "}
              <span className="text-pink-500">Connect</span>
            </h3>
            <p className="text-gray-600 max-w-md mb-8">
              I'm always excited to collaborate on new projects or just chat
              about design, tech, or creative ideas. Feel free to reach out!
            </p>
            <motion.a
              href={`mailto:${email}`}
              className="inline-flex items-center px-8 py-4 bg-pink-500 text-white rounded-lg hover:bg-pink-600 transition-colors font-medium"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <FiIcons.FiMail className="mr-2" />
              Send Me A Message
            </motion.a>
          </div>

          <div>
            <h4 className="text-2xl font-bold mb-8 text-gray-700">
              Find Me <span className="text-pink-500">Online</span>
            </h4>
            <div className="grid grid-cols-2 gap-4">
              {social.map((item, index) => {
                const Icon = renderIcon(item.platform);
                const isEmail = item.platform?.toLowerCase() === "email";
                const url = isEmail ? `mailto:${item.url}` : item.url;

                return (
                  <motion.a
                    key={index}
                    href={url}
                    target={isEmail ? "_self" : "_blank"}
                    rel="noopener noreferrer"
                    className="flex items-center space-x-3 p-4 rounded-lg border border-gray-200 hover:border-pink-300 transition-colors"
                    whileHover={{ y: -5 }}
                  >
                    <span className="text-pink-500 text-2xl">
                      <Icon size={24} />
                    </span>
                    <span className="font-medium">{item.platform}</span>
                  </motion.a>
                );
              })}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact5;
