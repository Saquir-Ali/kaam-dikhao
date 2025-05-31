import { motion } from "framer-motion";
import * as FiIcons from "react-icons/fi";
import * as SiIcons from "react-icons/si";
import { FaLink } from "react-icons/fa";

// Dynamic icon resolver
const iconMap = {
  github: FiIcons.FiGithub,
  linkedin: FiIcons.FiLinkedin,
  twitter: FiIcons.FiTwitter,
  email: FiIcons.FiMail,
};

const renderIcon = (platform) => {
  if (!platform) return FaLink;

  const key = platform.toLowerCase().trim();

  if (iconMap[key]) return iconMap[key];

  const pascalCase = key
    .split(/[\s-_]+/)
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join("");

  const simpleIconName = `Si${pascalCase}`;
  const DynamicIcon = SiIcons[simpleIconName];

  return DynamicIcon || FaLink;
};

const Contact14 = ({ email, social = [] }) => {
  const allContacts = [...social, { platform: "email", url: email }].filter(
    (item) => item.platform && item.url
  );

  return (
    <section
      id="contact"
      className="scroll-mt-24 py-16 px-4 sm:px-8 md:px-16 lg:px-24 text-white backdrop-blur-md"
    >
      <motion.div
        className="max-w-5xl mx-auto"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <div className="flex items-center gap-3 mb-10">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent">
            Contact
          </h2>
          <div className="flex-1 h-px bg-gradient-to-r from-purple-500/50 via-pink-500/50 to-blue-500/50" />
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <motion.div
            className="relative bg-[rgba(26,26,46,0.7)] backdrop-blur-md border border-[rgba(255,255,255,0.1)] rounded-xl p-5 shadow-lg hover:shadow-purple-500/30 transition-all group"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            whileHover={{ y: -8, scale: 1.02 }}
          >
            <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-purple-500/20 to-pink-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <h3 className="text-lg font-semibold text-white mb-3 relative z-10">
              Let's work together
            </h3>
            <p className="text-gray-400 mb-6 relative z-10">
              Have a project in mind or want to discuss potential opportunities?
              Feel free to reach out!
            </p>
            <div className="space-y-4 relative z-10">
              <div className="flex items-center gap-4">
                <div className="p-3 rounded-full bg-gradient-to-r from-purple-500 to-pink-500">
                  <FiIcons.FiMail className="text-white" />
                </div>
                <div>
                  <p className="text-sm text-gray-400">Email me at</p>
                  <a
                    href={`mailto:${email}`}
                    className="text-white hover:text-purple-400 transition-colors"
                  >
                    {email}
                  </a>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            className="relative bg-[rgba(26,26,46,0.7)] backdrop-blur-md border border-[rgba(255,255,255,0.1)] rounded-xl p-5 shadow-lg hover:shadow-purple-500/30 transition-all group"
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            whileHover={{ y: -8, scale: 1.02 }}
          >
            <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-purple-500/20 to-pink-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <h3 className="text-lg font-semibold text-white mb-3 relative z-10">
              Connect with me
            </h3>
            <p className="text-gray-400 mb-6 relative z-10">
              I'm active on these platforms. Let's connect and chat!
            </p>
            <div className="flex flex-wrap gap-4 relative z-10">
              {allContacts.map((item, i) => {
                const Icon = renderIcon(item.platform);
                const isEmail = item.platform?.toLowerCase() === "email";
                const url = isEmail ? `mailto:${item.url}` : item.url;

                return (
                  <motion.a
                    key={i}
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-4 rounded-lg bg-[rgba(42,42,42,0.7)] hover:bg-gradient-to-r from-purple-500 to-pink-500 transition-all text-gray-300 hover:text-white"
                    whileHover={{ y: -3 }}
                  >
                    <Icon className="text-xl" />
                  </motion.a>
                );
              })}
            </div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
};

export default Contact14;
