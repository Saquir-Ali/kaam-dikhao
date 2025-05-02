import { Link } from "react-router-dom";
import { motion } from "framer-motion";

export default function TemplateCard({ template }) {
  const cardVariants = {
    hidden: { opacity: 0, scale: 0.95 },
    visible: { opacity: 1, scale: 1, transition: { duration: 0.5 } },
    hover: { scale: 1.03, transition: { duration: 0.2 } },
  };

  const buttonVariants = {
    hover: { scale: 1.05, transition: { duration: 0.2 } },
    tap: { scale: 0.95 },
  };

  return (
    <motion.div
      className="template-card flex flex-col justify-between p-6 rounded-xl relative overflow-hidden"
      key={template._id}
      variants={cardVariants}
      initial="hidden"
      animate="visible"
      whileHover="hover"
      role="article"
      aria-labelledby={`template-${template._id}-title`}
    >
      <div className="relative z-10">
        <div className="relative group">
          <img
            src={template.previewUrl?.secure_url}
            alt={template.name}
            className="rounded-lg shadow-md mb-4 object-cover h-[200px] w-full transition-transform duration-300 group-hover:scale-102"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-white/10 to-transparent opacity-30 rounded-lg" />
          <div className="absolute top-2 right-2 bg-gray-800/80 text-white text-xs font-semibold px-3 py-1 rounded-full shadow-md">
            {template.price === 0 ? "Free" : `₹${template.price} / 3 Months`}
          </div>
        </div>
        <h3
          id={`template-${template._id}-title`}
          className="text-xl font-semibold text-white mb-2"
        >
          {template.name}
        </h3>
        <p className="text-sm text-gray-300 mb-4 flex-grow">
          {template.description}
        </p>
      </div>
      <div className="mt-auto flex justify-between gap-3 z-10">
        <Link to={`/preview/${template.templateId}`} className="w-1/3">
          <motion.button
            className="glass-btn-preview w-full text-sm"
            aria-label={`Preview ${template.name} template`}
            variants={buttonVariants}
            whileHover="hover"
            whileTap="tap"
          >
            Preview
          </motion.button>
        </Link>
        <Link to={`/create?template=${template.templateId}`} className="w-2/3">
          <motion.button
            className="glass-btn-create w-full text-sm"
            aria-label={`Create portfolio with ${template.name} template`}
            variants={buttonVariants}
            whileHover="hover"
            whileTap="tap"
          >
            Create Your Own
          </motion.button>
        </Link>
      </div>
    </motion.div>
  );
}
