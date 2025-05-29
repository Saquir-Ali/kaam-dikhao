import { motion } from "framer-motion";
import * as FiIcons from "react-icons/fi"; // Feather icons
import * as SiIcons from "react-icons/si"; // Simple Icons for wide brand coverage
import { FaLink } from "react-icons/fa"; // Fallback icon

const iconMap = {
  github: FiIcons.FiGithub,
  linkedin: FiIcons.FiLinkedin,
  email: FiIcons.FiMail,
  twitter: FiIcons.FiTwitter,
  // You can keep adding here if you want explicit feather icons
};

const Contact11 = ({ email = "", social = [] }) => {
  const renderIcon = (platform) => {
    if (!platform) return FaLink;

    const key = platform.toLowerCase().trim();

    // 1. Try feather icons (your existing map)
    if (iconMap[key]) return iconMap[key];

    // 2. Try Simple Icons from react-icons/si
    // Convert to PascalCase and add "Si" prefix for Simple Icons naming
    // e.g. "medium" -> "SiMedium", "facebook" -> "SiFacebook"
    const pascalCase = key
      .split(/[\s-_]+/) // split by space, dash or underscore
      .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
      .join("");
    const simpleIconName = "Si" + pascalCase;

    if (SiIcons[simpleIconName]) {
      return SiIcons[simpleIconName];
    }

    // 3. Fallback icon
    return FaLink;
  };

  return (
    <section id="contact" className="scroll-mt-20">
      <motion.h2
        className="text-xl md:text-2xl font-mono text-cyan-200 mb-6"
        initial={{ opacity: 0, x: -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        /uplink.contact
      </motion.h2>

      <div className="grid md:grid-cols-2 gap-10">
        {/* Terminal Form */}
        <motion.form
          className="bg-black border border-cyan-800/30 p-6 rounded-xl shadow shadow-cyan-500/10 space-y-4 text-cyan-100"
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          {/* Your form fields remain unchanged */}

          <button
            type="submit"
            className="bg-gradient-to-r from-cyan-500 to-magenta-500 text-black text-sm font-bold px-6 py-2 rounded-full shadow hover:shadow-magenta-400/30 transition"
          >
            uplink →
          </button>
        </motion.form>

        {/* Contact Methods */}
        <motion.div
          className="flex flex-col gap-4 justify-center"
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
        >
          {social.map((item, i) => {
            const Icon = renderIcon(item.platform);

            if (!Icon) return null;

            const isEmail = item.platform?.toLowerCase() === "email";
            const url = isEmail ? `mailto:${item.url}` : item.url;

            return (
              <a
                key={i}
                href={url}
                target={isEmail ? "_self" : "_blank"}
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-sm text-cyan-200 hover:text-magenta-400 font-mono transition"
              >
                <Icon size={18} />
                {item.label || item.platform}
              </a>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};

export default Contact11;
