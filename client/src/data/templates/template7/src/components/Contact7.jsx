import { motion } from "framer-motion";
import * as FiIcons from "react-icons/fi";
import * as SiIcons from "react-icons/si";
import { FaLink } from "react-icons/fa";

// Feather icon map
const iconMap = {
  github: FiIcons.FiGithub,
  linkedin: FiIcons.FiLinkedin,
  twitter: FiIcons.FiTwitter,
  email: FiIcons.FiMail,
  // Add more if needed
};

// Dynamic icon resolver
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

  if (SiIcons[simpleIconName]) return SiIcons[simpleIconName];

  // 3. Fallback
  return FaLink;
};

const Contact7 = ({ social = [], email }) => {
  return (
    <section
      id="contact"
      className="bg-black text-white py-24 border-t border-gray-800"
    >
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          className="grid md:grid-cols-2 gap-16 items-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          {/* Left: Direct Message */}
          <div className="space-y-5">
            <h2 className="text-4xl md:text-5xl font-extrabold text-white leading-tight">
              Let’s connect
              <br />
              <span className="text-green-400">and build together.</span>
            </h2>
            <p className="text-gray-400 max-w-md">
              Have an idea, opportunity, or just want to chat? Drop a message or
              ping me through any platform below.
            </p>
            <a
              href={`mailto:${email}`}
              className="inline-block bg-green-500 hover:bg-green-400 text-black px-6 py-3 mt-4 rounded-full font-semibold transition"
            >
              Say Hello
            </a>
          </div>

          {/* Right: Contact Icons Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-6">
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
                  className="group bg-neutral-900 border border-neutral-800 p-6 rounded-lg flex flex-col items-center justify-center hover:shadow-xl hover:border-green-500 transition text-center"
                  whileHover={{ scale: 1.05 }}
                >
                  <Icon size={24} className="text-green-400 mb-2" />
                  <span className="text-sm font-mono text-gray-300 group-hover:text-white transition">
                    {item.platform}
                  </span>
                </motion.a>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact7;
