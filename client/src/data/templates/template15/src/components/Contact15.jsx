import { motion } from "framer-motion";
import * as FiIcons from "react-icons/fi"; // Feather icons
import * as SiIcons from "react-icons/si"; // Simple Icons for wide brand coverage
import { FaLink } from "react-icons/fa"; // Fallback icon

const iconMap = {
  github: FiIcons.FiGithub,
  linkedin: FiIcons.FiLinkedin,
  email: FiIcons.FiMail,
  twitter: FiIcons.FiTwitter,
  // Add more explicit icons here if you want
};

const renderIcon = (platform) => {
  if (!platform) return FaLink;

  const key = platform.toLowerCase().trim();

  // 1. Try feather icons (your existing map)
  if (iconMap[key]) return iconMap[key];

  // 2. Try Simple Icons from react-icons/si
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

const Contact15 = ({ social = [], email = "" }) => {
  console.log(email)
  return (
    <section id="contact" className="py-24 ">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          className="grid md:grid-cols-2 gap-12 items-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div>
            <h3
              className="text-4xl font-['Orbitron'] font-bold mb-6"
              style={{
                background:
                  "linear-gradient(to right, var(--neon-pink), var(--neon-blue))",
                WebkitBackgroundClip: "text",
                backgroundClip: "text",
                color: "var(--neon-blue)",
              }}
            >
              Get In Touch
            </h3>
            <p
              className="max-w-md mb-8 font-['Roboto_Mono']"
              style={{ color: "var(--neon-blue)" }}
            >
              Ready to dive into a new project or just want to geek out? Let's
              connect and make something epic!
            </p>

            <motion.a
              href={`mailto:${email}`}
              className="inline-flex items-center px-10 py-4 bg-gradient-to-r from-neon-blue to-neon-pink text-white rounded-lg hover:shadow-[0_0_20px_rgba(255,0,255,0.8)] transition-all font-['Orbitron']"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
            >
              <FiIcons.FiMail className="mr-2" />
              Drop a Message
            </motion.a>
          </div>

          <div>
            <h4 className="text-2xl font-['Orbitron'] font-bold mb-8 text-neon-yellow">
              Connect With Me
            </h4>
            <div className="grid grid-cols-2 gap-6">
              {social.map((item, index) => {
                const Icon = renderIcon(item.platform);
                const href =
                  item.platform.toLowerCase() === "email"
                    ? `mailto:${item.url}`
                    : item.url;

                return (
                  <motion.a
                    key={index}
                    href={href}
                    target={item.platform === "email" ? "_self" : "_blank"}
                    rel="noopener noreferrer"
                    className="flex items-center space-x-3 p-4 bg-black/50 rounded-lg border-2 border-neon-blue/50 hover:border-neon-pink shadow-[0_0_10px_rgba(0,255,255,0.4)] transition-all"
                    whileHover={{ scale: 1.05 }}
                  >
                    <span className="text-neon-pink text-xl">
                      <Icon />
                    </span>
                    <span className="font-['Orbitron'] text-sm text-neon-blue">
                      {item.platform}
                    </span>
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

export default Contact15;
