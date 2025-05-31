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
  flip,
}) => {
  const previewUrl = usePreviewImage(image);
  return (
    <motion.div
      className={`flex flex-col md:flex-row ${flip ? "md:flex-row-reverse" : ""
        } gap-8 items-center mb-20`}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
    >
      {/* Image */}
      <div className="md:w-1/2 w-full">
        <img
          src={previewUrl}
          alt={`${title} Preview`}
          className="rounded-xl border-2 border-pink-500/40 shadow-lg hover:shadow-pink-500/30 transition"
        />
      </div>

      {/* Text */}
      <div className="md:w-1/2 w-full text-left space-y-4">
        <h3 className="text-2xl font-bold text-white">{title}</h3>
        <p className="text-gray-400">{description}</p>
        <div className="flex flex-wrap gap-2">
          {tags.map((tag, i) => (
            <span
              key={i}
              className="bg-neutral-800 border border-pink-500/30 text-pink-300 text-xs px-3 py-1 rounded-full font-mono"
            >
              {tag}
            </span>
          ))}
        </div>
        <div className="flex gap-6 pt-2 text-sm text-pink-400 font-medium">
          {liveURI && (
            <a
              href={liveURI}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:underline flex items-center gap-1"
            >
              Live <FiExternalLink size={14} />
            </a>
          )}
          {github && (
            <a
              href={github}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:underline flex items-center gap-1"
            >
              GitHub <FiGithub size={14} />
            </a>
          )}
        </div>
      </div>
    </motion.div>
  );
};

const Projects9 = ({ projects = [] }) => {
  return (
    <section
      id="projects"
      className="bg-black text-white py-24 border-t border-neutral-800"
    >
      <div className="max-w-6xl mx-auto px-6">
        <motion.h2
          className="text-3xl md:text-4xl font-bold text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <span className="text-pink-500">Selected Projects</span>
        </motion.h2>

        {projects.map((project, i) => (
          <ProjectCard key={i} {...project} flip={i % 2 !== 0} />
        ))}
      </div>
    </section>
  );
};

export default Projects9;
