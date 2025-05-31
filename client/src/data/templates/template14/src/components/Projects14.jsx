import { motion } from "framer-motion";
import { FiGithub, FiExternalLink } from "react-icons/fi";
import usePreviewImage from "../../../../../../hooks/usePreviewImage";
const ProjectCard = ({
  title,
  description,
  tags,
  liveURI,
  github,
  image,
  index,
}) => {
 const previewUrl = usePreviewImage(image);
  return (
    <motion.div
      className="relative bg-[rgba(26,26,46,0.7)] backdrop-blur-md border border-[rgba(255,255,255,0.1)] rounded-xl shadow-lg overflow-hidden group"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.1, ease: "easeOut" }}
      whileHover={{ y: -8, scale: 1.02 }}
    >
      {/* Glow effect on hover */}
      <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-purple-500/20 to-pink-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

      <div className="h-48 w-full overflow-hidden relative">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/60 z-10" />
        <img
          src={previewUrl}
          alt={`${title} Preview`}
          className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute bottom-0 left-0 p-4 z-20">
          <h3 className="text-lg sm:text-xl font-bold  bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent">
            {title}
          </h3>
        </div>
      </div>

      <div className="p-5 space-y-4">
        <p className="text-sm sm:text-base text-gray-300 leading-relaxed">
          {description}
        </p>

        <div className="flex flex-wrap gap-2">
          {tags.map((tag, i) => (
            <span
              key={i}
              className="text-xs px-2.5 py-1 rounded-full bg-[rgba(255,255,255,0.05)] text-gray-200 font-medium border border-[rgba(255,255,255,0.1)]"
            >
              {tag}
            </span>
          ))}
        </div>

        <div className="flex gap-4 pt-2">
          {github && (
            <motion.a
              href={github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-gray-200 hover:text-white transition-colors px-2 py-1 rounded-md hover:bg-[rgba(147,51,234,0.1)]"
              whileHover={{ scale: 1.05 }}
              COMMON
              System:whileTap={{ scale: 0.95 }}
            >
              <FiGithub className="text-lg" />
              <span className="text-sm">Code</span>
            </motion.a>
          )}
          {liveURI && (
            <motion.a
              href={liveURI}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-purple-300 hover:text-purple-200 transition-colors px-2 py-1 rounded-md hover:bg-[rgba(147,51,234,0.1)]"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <FiExternalLink className="text-lg" />
              <span className="text-sm">Live Demo</span>
            </motion.a>
          )}
        </div>
      </div>
    </motion.div>
  );
};

const Projects14 = ({ projects = [] }) => {
  return (
    <section
      id="projects"
      className="scroll-mt-24 py-16 px-4 sm:px-8 md:px-16 lg:px-24"
    >
      <motion.div
        className="max-w-5xl mx-auto"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <div className="flex items-center gap-3 mb-10">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent">
            Projects
          </h2>
          <div className="flex-1 h-px bg-gradient-to-r from-purple-500/50 via-pink-500/50 to-blue-500/50" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <ProjectCard key={index} {...project} index={index} />
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default Projects14;
