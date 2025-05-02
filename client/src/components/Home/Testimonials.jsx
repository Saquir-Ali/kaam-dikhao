import React from "react";
import { motion } from "framer-motion";
import { useMediaQuery } from "react-responsive";

const testimonials = [
  {
    id: 1,
    name: "Aarav Sharma",
    role: "Freelance Developer",
    quote: "Kaam Dikhao transformed my portfolio in minutes!",
    avatar: "https://via.placeholder.com/80",
  },
  {
    id: 2,
    name: "Priya Patel",
    role: "Graphic Designer",
    quote: "The futuristic design made my work stand out!",
    avatar: "https://via.placeholder.com/80",
  },
  {
    id: 3,
    name: "Vikram Singh",
    role: "Startup Founder",
    quote: "Customization is fantastic. Highly recommend!",
    avatar: "https://via.placeholder.com/80",
  },
];

const Testimonials = () => {
  const isMobile = useMediaQuery({ maxWidth: 768 });
  const cardVariants = {
    hidden: { opacity: 0, x: 20 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.5 } },
  };

  return (
    <section className="relative bg-gradient-to-br from-gray-950 via-purple-950 to-blue-950 py-20 px-4 sm:px-6 lg:px-8">
      <h2 className="text-4xl font-bold text-center text-white mb-12">
        What Our{" "}
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-gray-100 to-gray-300">
          Users Say
        </span>
      </h2>
      <div className="max-w-6xl mx-auto overflow-x-auto flex space-x-6 pb-4">
        {testimonials.map((testimonial) => (
          <motion.div
            key={testimonial.id}
            className="glass-card rounded-xl p-6 text-center flex-shrink-0 w-80"
            variants={isMobile ? {} : cardVariants}
            initial="hidden"
            animate="visible"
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
            <p className="text-sm text-gray-200">"{testimonial.quote}"</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Testimonials;
