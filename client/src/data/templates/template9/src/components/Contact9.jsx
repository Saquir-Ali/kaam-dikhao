import { motion } from "framer-motion";
import { FiMail, FiGithub, FiLinkedin, FiTwitter } from "react-icons/fi";

const platformIcons = {
  github: FiGithub,
  linkedin: FiLinkedin,
  twitter: FiTwitter,
  email: FiMail,
};

const Contact9 = ({ social = [], email }) => {
  return (
    <section
      id="contact"
      className="bg-black text-white py-24 border-t border-neutral-800"
    >
      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
        {/* Left Panel */}
        <motion.div
          className="space-y-6"
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl font-extrabold leading-tight">
            Let's{" "}
            <span className="text-pink-500 drop-shadow-[0_0_10px_rgba(236,72,153,0.4)]">
              Talk.
            </span>
          </h2>
          <p className="text-gray-400 max-w-lg">
            I’m open to internships, freelance projects, coffee chats, or just
            nerding out over APIs. Drop me a message or reach out on any
            platform below.
          </p>
          <a
            href={`mailto:${email}`}
            className="inline-block bg-pink-500 hover:bg-pink-400 text-black px-6 py-3 mt-4 rounded-full font-semibold transition shadow-lg shadow-pink-500/20"
          >
            Email Me
          </a>
        </motion.div>

        {/* Right: Contact Grid */}
        <motion.div
          className="grid grid-cols-2 sm:grid-cols-3 gap-6"
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          {social.map((item, i) => {
            const Icon = platformIcons[item.platform] || FiMail;
            const isEmail = item.platform === "email";
            const url = isEmail ? `mailto:${item.url}` : item.url;

            return (
              <motion.a
                key={i}
                href={url}
                target={isEmail ? "_self" : "_blank"}
                rel="noopener noreferrer"
                className="group bg-neutral-900 border border-neutral-800 p-6 rounded-xl hover:border-pink-500 hover:shadow-pink-500/20 transition text-center flex flex-col items-center justify-center"
                whileHover={{ y: -2 }}
              >
                <Icon className="text-pink-400 mb-2" size={22} />
                <span className="text-sm font-mono text-gray-300 group-hover:text-white transition">
                  {item.platform}
                </span>
              </motion.a>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};

export default Contact9;
