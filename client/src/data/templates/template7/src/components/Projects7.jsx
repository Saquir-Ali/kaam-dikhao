import { motion } from "framer-motion";
import { FiGithub, FiExternalLink } from "react-icons/fi";
import usePreviewImage from "../../../../../../hooks/usePreviewImage";

const ProjectCard = ({
  number,
  title,
  description,
  tags,
  liveURI,
  github,
  image,
  flip,
}) => {
  const previewUrl = usePreviewImage(image);
  const content = (
    <>
      <div className="flex-1 space-y-4">
        <p className="text-4xl font-bold text-gray-600 opacity-20">
          {number < 10 ? `0${number}` : number}
        </p>
        <h3 className="text-2xl font-extrabold text-white">{title}</h3>
        <p className="text-gray-400">{description}</p>
        <div className="flex flex-wrap gap-2 text-sm">
          {tags.map((tag, i) => (
            <span
              key={i}
              className="bg-gray-800 text-gray-300 px-3 py-1 rounded"
            >
              {tag}
            </span>
          ))}
        </div>
        <div className="pt-2 space-x-6 text-sm text-green-400 font-medium">
          {liveURI && (
            <a
              href={liveURI}
              className="inline-flex items-center gap-1 hover:underline"
              target="_blank"
              rel="noopener noreferrer"
            >
              Live Site <FiExternalLink size={14} />
            </a>
          )}
          {github && (
            <a
              href={github}
              className="inline-flex items-center gap-1 hover:underline"
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub <FiGithub size={14} />
            </a>
          )}
        </div>
      </div>
      <div className="flex-1">
        <div className="w-full max-w-md h-64 mx-auto overflow-hidden rounded-xl border border-gray-800 shadow-lg bg-black">
          <img
            src={previewUrl}
            alt={`${title} Preview`}
            className="w-full h-full object-contain"
          />
        </div>
      </div>
    </>
  );

  return (
    <motion.div
      className={`flex flex-col-reverse md:flex-row ${
        flip ? "md:flex-row-reverse" : ""
      } gap-8 items-center py-12 border-b border-gray-800`}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
    >
      {content}
    </motion.div>
  );
};

const Projects7 = ({ projects = [] }) => {
  return (
    <section id="projects" className="bg-black text-white py-20">
      <div className="max-w-6xl mx-auto px-6">
        <motion.h2
          className="text-3xl md:text-4xl font-bold mb-16 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <span className="text-green-400">My Projects</span>
        </motion.h2>

        <div className="space-y-16">
          {projects.map((project, i) => (
            <ProjectCard
              key={i}
              number={i + 1}
              {...project}
              flip={i % 2 !== 0} // flip layout on even cards
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects7;
