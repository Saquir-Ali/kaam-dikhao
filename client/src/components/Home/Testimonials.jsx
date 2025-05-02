import React from "react";
import { motion } from "framer-motion";
import { useMediaQuery } from "react-responsive";

// Mock testimonial data
const testimonials = [
  {
    id: 1,
    name: "Aarav Sharma",
    role: "Freelance Developer",
    quote:
      "Kaam Dikhao transformed my portfolio in minutes! The templates are sleek and professional.",
    avatar: "https://via.placeholder.com/80",
  },
  {
    id: 2,
    name: "Priya Patel",
    role: "Graphic Designer",
    quote:
      "I love the futuristic design. It made my work stand out to clients instantly!",
    avatar: "https://via.placeholder.com/80",
  },
  {
    id: 3,
    name: "Vikram Singh",
    role: "Startup Founder",
    quote:
      "The customization options are fantastic. Highly recommend for anyone building a portfolio.",
    avatar: "https://via.placeholder.com/80",
  },
];

const Testimonials = () => {
  const isMobile = useMediaQuery({ maxWidth: 768 });
  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 bg-transparent">
      <h2 className="text-4xl font-bold text-center text-white mb-12">
        What Our{" "}
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-gray-100 to-gray-300">
          Users Say
        </span>
      </h2>
      <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {testimonials.map((testimonial) => (
          <motion.div
            key={testimonial.id}
            className="how-card backdrop-blur-md bg-gray-900/50 border border-gray-800 rounded-xl p-6 shadow-sm hover:shadow-cyan-400/30 transition-all duration-300 text-center"
            variants={isMobile ? {} : cardVariants}
            initial={isMobile ? {} : "hidden"}
            whileInView={isMobile ? {} : "visible"}
            viewport={{ once: true }}
            role="article"
            aria-labelledby={`testimonial-${testimonial.id}-title`}
          >
            <img
              src={testimonial.avatar}
              alt={`${testimonial.name} avatar`}
              className="w-16 h-16 rounded-full mx-auto mb-4 object-cover"
              loading="lazy"
            />
            <h3
              id={`testimonial-${testimonial.id}-title`}
              className="text-lg font-semibold text-white mb-2"
            >
              {testimonial.name}
            </h3>
            <p className="text-sm text-gray-300 mb-4">{testimonial.role}</p>
            <p className="text-gray-200 text-sm">"{testimonial.quote}"</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Testimonials;
