import { motion } from "framer-motion";

const Hero9 = ({ name, title, bio, resumeUrl = "#" }) => {
  return (
    <section
      id="home"
      className="min-h-screen flex flex-col justify-center px-6 pb-40 bg-black text-white mt-20 md:mt-0"
    >
      <div className="max-w-5xl mx-auto text-left space-y-6">
        {/* Heading */}
        <motion.h1
          className="text-4xl md:text-6xl font-extrabold leading-tight tracking-tight"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          Hi, I am{" "}
          <span className="text-pink-500 drop-shadow-[0_0_10px_rgba(236,72,153,0.6)]">
            {name.split(" ").slice(-1)}
          </span>
        </motion.h1>

        {/* Bio */}
        <motion.p
          className="text-lg text-gray-400 max-w-3xl"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
        >
          {bio}
        </motion.p>

        {/* Highlight Tagline */}
        <motion.p
          className="text-md font-medium text-white"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
        >
          This is my space for{" "}
          <span className="bg-pink-600/80 text-white px-2 py-0.5 rounded">
            thoughts, reflections & everything
          </span>{" "}
          in between.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          className="flex flex-col sm:flex-row gap-4 pt-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.6 }}
        >
          <a
            href="#projects"
            className="w-full sm:w-auto flex justify-between items-center bg-neutral-900 border border-purple-600/40 px-6 py-3 rounded-lg text-white hover:border-pink-500 transition shadow-md hover:shadow-pink-500/20"
          >
            <span className="text-left">
              <div className="text-sm text-purple-400">What I built</div>
              <div className="font-semibold">Projects →</div>
            </span>
          </a>
          <a
            href={resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto flex justify-between items-center bg-neutral-900 border border-pink-600/40 px-6 py-3 rounded-lg text-white hover:border-pink-400 transition shadow-md hover:shadow-pink-400/30"
          >
            <span className="text-left">
              <div className="text-sm text-pink-400">Hire me!</div>
              <div className="font-semibold">Resume →</div>
            </span>
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero9;
