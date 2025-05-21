import { motion } from "framer-motion";

const About8 = ({ about }) => {
  return (
    <section
      id="about"
      className="py-20 px-6 bg-black/50 relative overflow-hidden"
    >
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center"
        >
          <div>
            <h2 className="text-4xl font-bold mb-8 text-transparent bg-clip-text bg-gradient-to-r from-rose-500 to-violet-600">
              About Me
            </h2>
            <p className="text-gray-300 leading-relaxed text-lg">{about}</p>
          </div>
          <div className="grid grid-cols-3 gap-4">
            {Array.from({ length: 9 }).map((_, i) => (
              <motion.div
                key={i}
                className="aspect-square bg-gray-900 border border-gray-800 hover:border-rose-400 transition-colors flex items-center justify-center"
                whileHover={{
                  scale: 1.05,
                  rotate: Math.random() > 0.5 ? 2 : -2,
                }}
              >
                <span className="text-rose-400 text-xs font-mono">
                  {
                    ["DEV", "CODE", "UI", "UX", "WEB", "3D", "AI", "NFT", "VR"][
                      i
                    ]
                  }
                </span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About8;
