import { motion } from "framer-motion";
import { FiMail, FiGithub, FiLinkedin } from "react-icons/fi";

const iconMap = {
  github: FiGithub,
  linkedin: FiLinkedin,
  email: FiMail,
};

const Contact11 = ({ email, social = [] }) => {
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
          <div>
            <label className="block mb-1 text-sm font-mono text-cyan-300">
              /name
            </label>
            <input
              type="text"
              placeholder="Enter your handle"
              className="w-full bg-black border border-cyan-800/40 px-4 py-2 rounded text-sm focus:outline-none focus:ring-1 focus:ring-magenta-500 transition"
            />
          </div>
          <div>
            <label className="block mb-1 text-sm font-mono text-cyan-300">
              /email
            </label>
            <input
              type="email"
              placeholder="enter@grid.node"
              className="w-full bg-black border border-cyan-800/40 px-4 py-2 rounded text-sm focus:outline-none focus:ring-1 focus:ring-magenta-500 transition"
            />
          </div>
          <div>
            <label className="block mb-1 text-sm font-mono text-cyan-300">
              /message
            </label>
            <textarea
              rows="4"
              placeholder="Query upload payload..."
              className="w-full bg-black border border-cyan-800/40 px-4 py-2 rounded text-sm resize-none focus:outline-none focus:ring-1 focus:ring-magenta-500 transition"
            />
          </div>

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
            const Icon = iconMap[item.platform];
            const isEmail = item.platform === "email";
            const url = isEmail ? `mailto:${item.url}` : item.url;

            return (
              <a
                key={i}
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-sm text-cyan-200 hover:text-magenta-400 font-mono transition"
              >
                <Icon size={18} /> {item.platform}
              </a>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};

export default Contact11;
