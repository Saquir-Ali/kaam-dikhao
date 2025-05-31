import { motion } from "framer-motion";
import usePreviewImage from "../../../../../../hooks/usePreviewImage";

const Hero7 = ({ name, title, bio, image }) => {
  const previewUrl = usePreviewImage(image);
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center text-left px-6 pt-32 pb-20 bg-black text-white"
    >
      <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-10 items-center">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="space-y-6"
        >
          <p className="text-sm uppercase tracking-widest text-green-400 font-semibold">
            Hi there 👋, I'm
          </p>
          <h1 className="text-4xl md:text-5xl font-extrabold leading-tight text-white">
            {name}
          </h1>
          <h2 className="text-xl md:text-2xl font-medium text-gray-300">
            {title}
          </h2>
          <p className="text-md text-gray-400 leading-relaxed max-w-lg">
            {bio}
          </p>
          <div className="flex gap-4 pt-4">
            <a
              href="#contact"
              className="bg-green-400 hover:bg-green-500 text-black font-semibold px-6 py-2 rounded transition"
            >
              Hire Me
            </a>
            <a
              href="#projects"
              className="border border-green-400 text-green-400 hover:bg-green-500 hover:text-black px-6 py-2 rounded font-semibold transition"
            >
              See Work
            </a>
          </div>
        </motion.div>

        {/* Optional: add illustration or image if needed */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="hidden md:block"
        >
          <img
            src={previewUrl}
            alt="Developer Illustration"
            className="w-64 h-64 object-cover rounded-lg mx-auto shadow-lg"
          />
        </motion.div>
      </div>
    </section>
  );
};

export default Hero7;
