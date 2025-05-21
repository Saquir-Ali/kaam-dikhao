import { motion } from "framer-motion";
import { FiGithub, FiLinkedin, FiTwitter, FiMail } from "react-icons/fi";

const Contact6 = ({ social = [], email }) => {
  const getIcon = (platform) => {
    switch (platform.toLowerCase()) {
      case "github":
        return <FiGithub size={20} />;
      case "linkedin":
        return <FiLinkedin size={20} />;
      case "twitter":
        return <FiTwitter size={20} />;
      case "email":
        return <FiMail size={20} />;
      default:
        return null;
    }
  };

  return (
    <section id="contact" className="py-20">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          className="grid md:grid-cols-2 gap-12"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <div>
            <motion.h2
              className="text-3xl md:text-4xl font-bold mb-8 text-cyan-400 tracking-wider"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              LET'S TALK
            </motion.h2>
            <motion.p
              className="text-gray-400 mb-8 leading-relaxed"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              Interested in collaborating or just want to chat about tech?
              <br />
              Shoot me a message—I don't bite!
            </motion.p>
            <motion.a
              href={`mailto:${email}`}
              className="inline-flex items-center px-8 py-3 bg-cyan-600/20 border border-cyan-400 text-cyan-400 rounded hover:bg-cyan-600/30 transition-colors font-mono tracking-wider"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <FiMail className="mr-2" />
              SEND EMAIL
            </motion.a>
          </div>

          <div>
            <h3 className="text-xl font-bold mb-6 text-purple-400 tracking-wider">
              FIND ME ONLINE
            </h3>
            <div className="grid grid-cols-2 gap-4">
              {social.map((item, i) => (
                <motion.a
                  key={i}
                  href={
                    item.platform === "Email" ? `mailto:${item.url}` : item.url
                  }
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center space-x-3 p-4 bg-gray-900/50 rounded-lg border border-gray-800 hover:border-cyan-400/50 transition-colors"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  whileHover={{ y: -5 }}
                >
                  <span className="text-cyan-400">
                    {getIcon(item.platform)}
                  </span>
                  <span className="font-mono">{item.platform}</span>
                </motion.a>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact6;
