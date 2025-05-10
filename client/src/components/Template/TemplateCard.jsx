import { Link } from "react-router-dom";
import { motion } from "framer-motion";

export default function TemplateCard({ template }) {
  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "backOut",
      },
    },
    hover: {
      y: -8,
      transition: {
        duration: 0.3,
        ease: "easeOut",
      },
    },
  };

  const buttonVariants = {
    hover: {
      scale: 1.05,
      boxShadow: "0 4px 20px rgba(34, 211, 238, 0.3)",
      transition: {
        duration: 0.2,
      },
    },
    tap: {
      scale: 0.98,
    },
  };

  return (
    <motion.div
      className="group relative rounded-xl overflow-hidden p-0.5 bg-gradient-to-br from-cyan-500/20 via-blue-500/10 to-sky-500/10 shadow-xl"
      key={template._id}
      variants={cardVariants}
      initial="hidden"
      animate="visible"
      whileHover="hover"
      role="article"
      aria-labelledby={`template-${template._id}-title`}
    >
      {/* Gradient border effect */}
      <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/30 via-blue-500/20 to-sky-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

      <div className="h-full bg-gradient-to-br from-gray-900 to-gray-800/90 rounded-xl p-6 backdrop-blur-sm border border-gray-800/50">
        {/* Image with overlay */}
        <div className="relative overflow-hidden rounded-lg mb-6 border border-cyan-900/30">
          <img
            src={template.previewUrl?.secure_url}
            alt={template.name}
            className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-105"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
            <span className="text-white font-medium">Click to preview</span>
          </div>

          {/* Price badge */}
          <div className="absolute top-3 right-3 bg-gradient-to-r from-gray-900/90 to-gray-800/90 text-white text-xs font-semibold px-3 py-1 rounded-full shadow-lg border border-gray-700/50">
            {template.price === 0 ? (
              <span className="text-cyan-400">Free</span>
            ) : (
              <span>
                ₹{template.price}
                <span className="text-gray-400 text-xxs"> / 3mo</span>
              </span>
            )}
          </div>
        </div>

        {/* Content */}
        <div className="mb-6">
          <h3
            id={`template-${template._id}-title`}
            className="text-xl font-bold text-white mb-3 group-hover:text-cyan-400 transition-colors"
          >
            {template.name}
          </h3>
          <p className="text-gray-300 text-sm leading-relaxed">
            {template.description}
          </p>
        </div>

        {/* Buttons */}
        <div className="flex justify-center gap-3">
          <Link to={`/preview/${template.templateId}`} className="flex-1">
            <motion.button
              className="w-full px-4 py-2.5 text-sm font-medium rounded-lg bg-gradient-to-r from-gray-700/50 to-gray-800/70 border border-gray-700 hover:border-cyan-400/40 text-gray-200 hover:text-white transition-all duration-300 shadow-md hover:shadow-cyan-500/20"
              variants={buttonVariants}
              whileHover="hover"
              whileTap="tap"
              aria-label={`Preview ${template.name} template`}
            >
              Preview
            </motion.button>
          </Link>
          <Link
            to={`/create?template=${template.templateId}`}
            className="flex-1"
          >
            <motion.button
              className="w-full px-4 py-2.5 text-sm font-medium rounded-lg bg-gradient-to-r from-cyan-600/90 to-blue-600/90 hover:from-cyan-500 hover:to-blue-500 text-white transition-all duration-300 shadow-md hover:shadow-cyan-500/30"
              variants={buttonVariants}
              whileHover="hover"
              whileTap="tap"
              aria-label={`Create portfolio with ${template.name} template`}
            >
              Use Template
            </motion.button>
          </Link>
        </div>
      </div>
    </motion.div>
  );
}
