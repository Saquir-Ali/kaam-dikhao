import { motion } from "framer-motion";
import * as FiIcons from "react-icons/fi"; // Dynamic icon import
import { FaLink } from "react-icons/fa"; // Fallback icon

const platformIconMap = {
  github: FiIcons.FiGithub,
  linkedin: FiIcons.FiLinkedin,
  twitter: FiIcons.FiTwitter,
  email: FiIcons.FiMail,
};

const Contact4 = ({ social , email} ) => {
  const renderIcon = (platform) => {
    const key = platform.toLowerCase().trim();
    return platformIconMap[key] || FaLink; // Return the icon or fallback icon
  };

  return (
    <section id="contact" className="py-20 bg-gray-950">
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
              <span className="text-gray-400">Get In</span>{" "}
              <span className="text-cyan-400">Touch</span>
            </h3>
            <p className="text-gray-400 max-w-md mb-8">
              I'm always interested in hearing about new projects and
              opportunities. Feel free to reach out if you'd like to collaborate
              or just say hi!
            </p>

            <motion.a
              href={`mailto:${email}`}
              className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-cyan-600 to-purple-600 text-white rounded hover:opacity-90 transition-opacity font-mono"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <FiIcons.FiMail className="mr-2" />
              Send Me A Message
            </motion.a>
          </div>

          <div>
            <h4 className="text-2xl font-bold mb-8 text-gray-300">
              Connect <span className="text-cyan-400">With Me</span>
            </h4>
            <div className="grid grid-cols-2 gap-4">
              {social.map((item, index) => {
                const Icon = renderIcon(item.platform); // Dynamically choose icon
                const href = item.platform.toLowerCase() === "email" ? `mailto:${item.url}` : item.url;

                return (
                  <motion.a
                    key={index}
                    href={href}
                    target={item.platform === "email" ? "_self" : "_blank"}
                    rel="noopener noreferrer"
                    className="flex items-center space-x-3 p-4 bg-gray-900 rounded-lg border border-gray-800 hover:border-cyan-400/50 transition-colors"
                    whileHover={{ y: -5 }}
                  >
                    <span className="text-cyan-400 text-xl">{<Icon />}</span>
                    <span className="font-mono text-sm">{item.label}</span>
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

export default Contact4;
