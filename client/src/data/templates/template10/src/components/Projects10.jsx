import { motion } from "framer-motion";
import { FiGithub, FiExternalLink } from "react-icons/fi";
import usePreviewImage from "../../../../../../hooks/usePreviewImage";

const ProjectCard = ({ title, description, tags, liveURI, github, image }) => {
  const previewUrl = usePreviewImage(image);
  return (
    <motion.div
      className="flex-shrink-0 w-[280px] sm:w-[320px] bg-neutral-900 rounded-2xl overflow-hidden border border-neutral-800"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.4 }}
    >
      {/* Image */}
      <div className="h-48 w-full overflow-hidden">
        <img
          src={previewUrl}
          alt={`${title} Preview`}
          className="object-cover w-full h-full hover:scale-105 transition-transform duration-300"
        />
      </div>

      {/* Card Content */}
      <div className="p-4 space-y-3 z-10 relative">
        <h3 className="text-lg font-bold text-white">{title}</h3>
        <p className="text-sm text-gray-400">{description}</p>

        {/* Tech Tags */}
        <div className="flex flex-wrap gap-2 pt-1">
          {tags.map((tag, i) => (
            <span
              key={i}
              className="bg-gradient-to-r from-pink-600 to-purple-600 text-white text-xs px-3 py-1 rounded-full font-mono"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Links */}
        <div className="flex gap-4 pt-3 text-pink-400 text-sm">
          {liveURI && (
            <a
              href={liveURI}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1 hover:underline"
            >
              Live <FiExternalLink size={14} />
            </a>
          )}
          {github && (
            <a
              href={github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1 hover:underline"
            >
              GitHub <FiGithub size={14} />
            </a>
          )}
        </div>
      </div>
    </motion.div>
  );
};

const Projects10 = ({ projects = [] }) => {
  return (
    <section id="projects" className="mt-20 min-h-[60vh]">
      <motion.h2
        className="text-3xl md:text-4xl font-bold text-center mb-10"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <span className="text-transparent bg-gradient-to-r from-pink-500 via-fuchsia-500 to-purple-500 bg-clip-text">
          Featured Work
        </span>
      </motion.h2>

      {/* Fixed horizontal scroll container */}
      <div className="relative">
        <div className="overflow-x-auto overflow-y-hidden scrollbar-none ">
          <div className="flex gap-6 px-1 pb-4 w-max mx-auto">
            {projects.map((project, index) => (
              <ProjectCard key={index} {...project} />
            ))}
          </div>
        </div>

        {/* Gradient fade effect on sides */}
        <div className="pointer-events-none absolute inset-y-0 left-0 w-10 bg-gradient-to-r from-black to-transparent"></div>
        <div className="pointer-events-none absolute inset-y-0 right-0 w-10 bg-gradient-to-l from-black to-transparent"></div>
      </div>
    </section>
  );
};

export default Projects10;
