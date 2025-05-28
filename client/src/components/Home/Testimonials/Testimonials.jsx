import React from "react";
import { motion } from "framer-motion";
import { useMediaQuery } from "react-responsive";
import { FaQuoteLeft, FaStar } from "react-icons/fa";

const testimonials = [
  {
    id: 1,
    name: "Aarav Sharma",
    role: "Freelance Developer",
    quote:
      "Kaam Dikhao transformed my portfolio in minutes! I landed 3 new clients within a week of using it.",
    avatar: "https://randomuser.me/api/portraits/men/32.jpg",
    rating: 5,
  },
  {
    id: 2,
    name: "Priya Patel",
    role: "Graphic Designer",
    quote:
      "The futuristic design templates made my work stand out. My interview call rate increased by 40%!",
    avatar: "https://randomuser.me/api/portraits/women/44.jpg",
    rating: 5,
  },
  {
    id: 3,
    name: "Vikram Singh",
    role: "Startup Founder",
    quote:
      "The customization options are fantastic. We built our entire team portfolio in one afternoon.",
    avatar: "https://randomuser.me/api/portraits/men/67.jpg",
    rating: 4,
  },
  // {
  //   id: 4,
  //   name: "Neha Gupta",
  //   role: "UX Designer",
  //   quote:
  //     "Best portfolio builder I've used. The live link feature saved me so much time with recruiters.",
  //   avatar: "https://randomuser.me/api/portraits/women/68.jpg",
  //   rating: 5,
  // },
  // {
  //   id: 5,
  //   name: "Rahul Mehta",
  //   role: "Photographer",
  //   quote:
  //     "My visual portfolio looks stunning on all devices. Got featured in two design magazines!",
  //   avatar: "https://randomuser.me/api/portraits/men/75.jpg",
  //   rating: 5,
  // },
];

const Testimonials = ({ siteStats }) => {
  const isMobile = useMediaQuery({ maxWidth: 768 });
  const {
    averageRating = 0,
    satisfactionRate = 0,
    portfolioCreated = 0,
  } = siteStats || {};


  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: [0.16, 1, 0.3, 1],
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

  return (
    <section className="relative bg-gradient-to-br from-[#0b1120] via-[#112239] to-[#181f2b] py-24 px-4 sm:px-6 lg:px-8 overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 rounded-full bg-purple-500 blur-3xl opacity-30 animate-pulse" />
        <div className="absolute bottom-1/3 right-1/3 w-72 h-72 rounded-full bg-blue-500 blur-3xl opacity-20" />
      </div>

      {/* Section header */}
      <div className="relative z-10 max-w-4xl mx-auto text-center mb-16">
        <motion.h2
          className="text-4xl sm:text-5xl font-bold text-white mb-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          Loved by{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-sky-400 to-blue-500 animate-gradient-x">
            Creatives Worldwide
          </span>
        </motion.h2>
        <motion.p
          className="text-xl text-gray-300/90 max-w-3xl mx-auto"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.6 }}
        >
          Join thousands of professionals who boosted their careers with Kaam
          Dikhao
        </motion.p>
      </div>

      {/* Testimonials carousel */}
      <motion.div
        className="relative z-10 max-w-7xl mx-auto"
        variants={isMobile ? {} : containerVariants}
        initial="hidden"
        animate="visible"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial) => (
            <motion.div
              key={testimonial.id}
              className="group relative rounded-xl overflow-hidden p-0.5 bg-gradient-to-br from-cyan-500/20 via-blue-500/10 to-sky-500/10 shadow-xl"
              variants={cardVariants}
              whileHover="hover"
              role="article"
              aria-labelledby={`testimonial-${testimonial.id}-title`}
            >
              <div className="h-full bg-gradient-to-br from-gray-900 to-gray-800/90 rounded-xl p-8 backdrop-blur-sm border border-gray-800/50">
                {/* Quote icon */}
                <FaQuoteLeft className="text-cyan-400/30 text-5xl absolute top-4 right-4" />

                {/* Avatar */}
                <div className="relative w-20 h-20 mx-auto mb-6">
                  <img
                    src={testimonial.avatar}
                    alt={`${testimonial.name} avatar`}
                    className="w-full h-full rounded-full object-cover border-2 border-cyan-400/30"
                    loading="lazy"
                  />
                  <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 bg-cyan-500/90 text-white text-xs font-bold px-3 py-1 rounded-full shadow-md flex items-center">
                    <FaStar className="mr-1 text-yellow-300" />
                    {testimonial.rating}
                  </div>
                </div>

                {/* Content */}
                <div className="text-center">
                  <h3
                    id={`testimonial-${testimonial.id}-title`}
                    className="text-xl font-bold text-white mb-2 group-hover:text-cyan-400 transition-colors"
                  >
                    {testimonial.name}
                  </h3>
                  <p className="text-sm text-cyan-300 mb-4">
                    {testimonial.role}
                  </p>
                  <p className="text-gray-300 text-sm leading-relaxed mb-4 italic relative">
                    "{testimonial.quote}"
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Stats bar */}
      <motion.div
        className="relative z-10 mt-16 mx-auto max-w-4xl bg-white/5 backdrop-blur-md rounded-xl py-6 px-8 grid grid-cols-2 md:grid-cols-4 gap-6 border border-gray-800/50"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8, duration: 0.6 }}
      >
        <div className="text-center">
          <div className="text-3xl font-bold text-cyan-400 mb-1">{portfolioCreated || "10K"}+</div>
          <div className="text-sm text-gray-300">Portfolios Created</div>
        </div>
        <div className="text-center">
          <div className="text-3xl font-bold text-purple-400 mb-1">{averageRating || "4.9★"}★</div>
          <div className="text-sm text-gray-300">Average Rating</div>
        </div>
        <div className="text-center">
          <div className="text-3xl font-bold text-blue-400 mb-1">{satisfactionRate || "70"}%</div>
          <div className="text-sm text-gray-300">Satisfaction Rate</div>
        </div>
        <div className="text-center">
          <div className="text-3xl font-bold text-emerald-400 mb-1">24/7</div>
          <div className="text-sm text-gray-300">Support Available</div>
        </div>
      </motion.div>
    </section>
  );
};

export default Testimonials;
