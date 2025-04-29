import { motion } from "framer-motion";
import { FiGithub, FiLinkedin, FiMail, FiTwitter } from "react-icons/fi";
// import { FiMail, FiGithub, FiLinkedin, FiTwitter } from "react-icons/fi";

const Contact4 = ({ social }) => {
  const socialIcons = [
    { icon: <FiGithub />, href: social.github, label: "GitHub" },
    { icon: <FiLinkedin />, href: social.linkedin, label: "LinkedIn" },
    { icon: <FiTwitter />, href: social.twitter, label: "Twitter" },
    { icon: <FiMail />, href: `mailto:${social.email}`, label: "Email" },
  ];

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
              href={`mailto:${social.email}`}
              className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-cyan-600 to-purple-600 text-white rounded hover:opacity-90 transition-opacity font-mono"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <FiMail className="mr-2" />
              Send Me A Message
            </motion.a>
          </div>

          <div>
            <h4 className="text-2xl font-bold mb-8 text-gray-300">
              Connect <span className="text-cyan-400">With Me</span>
            </h4>
            <div className="grid grid-cols-2 gap-4">
              {socialIcons.map((item, i) => (
                <motion.a
                  key={i}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center space-x-3 p-4 bg-gray-900 rounded-lg border border-gray-800 hover:border-cyan-400/50 transition-colors"
                  whileHover={{ y: -5 }}
                >
                  <span className="text-cyan-400 text-xl">{item.icon}</span>
                  <span className="font-mono text-sm">{item.label}</span>
                </motion.a>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact4;
