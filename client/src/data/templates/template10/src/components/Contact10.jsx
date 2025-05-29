import { motion } from "framer-motion";
import * as FiIcons from "react-icons/fi";
import * as SiIcons from "react-icons/si";
import { FaLink } from "react-icons/fa";

const iconMap = {
  github: FiIcons.FiGithub,
  linkedin: FiIcons.FiLinkedin,
  twitter: FiIcons.FiTwitter,
  email: FiIcons.FiMail,
};

const renderIcon = (platform) => {
  if (!platform) return FaLink;

  const key = platform.toLowerCase().trim();

  // 1. Known feather icon
  if (iconMap[key]) return iconMap[key];

  // 2. Try Simple Icon dynamically
  const pascalCase = key
    .split(/[\s-_]+/)
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join("");
  const simpleIconName = `Si${pascalCase}`;

  const DynamicIcon = SiIcons[simpleIconName];
  return DynamicIcon || FaLink;
};

const Contact10 = ({ social = [], email }) => {
  const emailAlreadyIncluded = social.some((s) => s.platform === "email");
  const allContacts = emailAlreadyIncluded
    ? social
    : [...social, { platform: "email", url: email }];

  return (
    <section id="contact" className="relative scroll-mt-20">
      {/* Diagonal BG */}
      <div className="absolute inset-0 bg-gradient-to-br from-pink-900/10 via-black to-purple-900/10 rotate-1 z-[-1]" />

      <motion.h2
        className="text-3xl md:text-4xl font-bold text-center mb-12"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <span className="text-transparent bg-gradient-to-r from-pink-500 via-fuchsia-500 to-purple-500 bg-clip-text">
          Let’s Connect
        </span>
      </motion.h2>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6 place-items-center">
        {allContacts.map((item, i) => {
          const Icon = renderIcon(item.platform);
          const isEmail = item.platform?.toLowerCase() === "email";
          const url = isEmail ? `mailto:${item.url}` : item.url;

          return (
            <motion.a
              key={i}
              href={url}
              target={isEmail ? "_self" : "_blank"}
              rel="noopener noreferrer"
              className="bg-neutral-900 border border-neutral-800 w-full text-center p-6 rounded-xl hover:shadow-xl hover:shadow-pink-500/20 transition flex flex-col items-center"
              whileHover={{ y: -4 }}
            >
              <Icon size={24} className="text-pink-400 mb-2" />
              <span className="text-sm font-mono text-gray-200 capitalize">
                {item.platform}
              </span>
            </motion.a>
          );
        })}
      </div>

      <div className="text-center text-sm text-gray-500 pt-10">
        Or just send me a{" "}
        <a
          href={`mailto:${email}`}
          className="text-pink-400 font-semibold underline underline-offset-2 hover:text-pink-300"
        >
          message
        </a>{" "}
        directly.
      </div>
    </section>
  );
};

export default Contact10;
