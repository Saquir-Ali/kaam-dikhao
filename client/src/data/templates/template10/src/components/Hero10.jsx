import { motion } from "framer-motion";
import usePreviewImage from "../../../../../../hooks/usePreviewImage";

const Hero10 = ({ name, title, bio, image}) => {
 const previewUrl = usePreviewImage(image);

  return (
    <section id="home" className="pt-20">
      <div className="grid md:grid-cols-2 gap-12 items-center">
        {/* Left: Gradient Text & Bio */}
        <div className="space-y-6">
          <motion.h1
            className="text-4xl md:text-5xl font-extrabold leading-tight"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-white">Hi, I’m </span>
            <span className="bg-gradient-to-r from-pink-500 via-fuchsia-500 to-purple-600 text-transparent bg-clip-text drop-shadow">
              {name}
            </span>
          </motion.h1>

          <motion.p
            className="text-lg text-gray-300 max-w-lg"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            {bio}
          </motion.p>

          <motion.div
            className="text-sm font-mono text-pink-400"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
          >
            ❝ {title} ❞
          </motion.div>

          <motion.div
            className="flex flex-wrap gap-3 pt-4"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
          >
            <span className="px-4 py-1 rounded-full bg-pink-600/20 text-pink-300 text-xs font-semibold tracking-wide">
              creative thinker
            </span>
            <span className="px-4 py-1 rounded-full bg-purple-600/20 text-purple-300 text-xs font-semibold tracking-wide">
              lifelong learner
            </span>
            <span className="px-4 py-1 rounded-full bg-blue-600/20 text-blue-300 text-xs font-semibold tracking-wide">
              clean coder
            </span>
          </motion.div>
        </div>

        {/* Right: Visual Illustration */}
        <motion.div
          className="relative w-full h-[300px] md:h-[400px] rounded-3xl overflow-hidden shadow-lg shadow-pink-500/20"
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
        >
          {/* Gradient background */}
          <div className="absolute inset-0 bg-gradient-to-br from-pink-500 via-fuchsia-500 to-purple-600 animate-pulse" />

          {/* Image layer */}
          {image && (
            <img
              src={ previewUrl}
              alt="Hero Visual"
              className="absolute inset-0 w-full h-full object-cover mix-blend-overlay"
            />
          )}
        </motion.div>
      </div>
    </section>
  );
};

export default Hero10;
