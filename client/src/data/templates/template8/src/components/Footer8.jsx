import { motion } from "framer-motion";

const Footer8 = ({ social, name }) => {
  return (
    <footer className="py-12 px-6 bg-black border-t border-gray-800/50">
      <div className="max-w-4xl mx-auto">
        <motion.div
          className="flex flex-col md:flex-row items-center justify-between gap-6"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="text-center md:text-left">
            <h3 className="text-xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-rose-500 to-violet-600">
              {name}
            </h3>
            <p className="text-gray-500 text-sm mt-2">
              Crafting digital experiences with passion
            </p>
          </div>

          <div className="flex items-center gap-6">
            {social.map((item, index) => (
              <motion.a
                key={index}
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-rose-400 transition-colors"
                whileHover={{ y: -3 }}
              >
                {item.platform}
              </motion.a>
            ))}
          </div>
        </motion.div>

        <motion.div
          className="mt-12 pt-6 border-t border-gray-800/30 text-center text-gray-600 text-sm"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <p>© {new Date().getFullYear()} All Rights Reserved</p>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer8;
