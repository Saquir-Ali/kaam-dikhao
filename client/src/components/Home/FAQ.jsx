import React, { useState } from "react";
import { motion } from "framer-motion";
import { useMediaQuery } from "react-responsive";
import { FaChevronDown } from "react-icons/fa";

const faqs = [
  {
    id: 1,
    question: "How do I start creating a portfolio?",
    answer:
      "Choose a template, customize it with our editor, and share your unique link.",
  },
  {
    id: 2,
    question: "Are the templates free?",
    answer: "We offer both free and premium templates to suit your needs.",
  },
  {
    id: 3,
    question: "Can I use my portfolio on mobile?",
    answer: "Yes, all portfolios are fully responsive and mobile-friendly.",
  },
];

const FAQ = () => {
  const isMobile = useMediaQuery({ maxWidth: 768 });
  const [openId, setOpenId] = useState(null);

  const toggleFAQ = (id) => {
    setOpenId(openId === id ? null : id);
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.2 } },
  };
  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  return (
    <section className="relative bg-gradient-to-br from-gray-950 via-purple-950 to-blue-950 py-20 px-4 sm:px-6 lg:px-8">
      <h2 className="text-4xl font-bold text-center text-white mb-12">
        Frequently Asked{" "}
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-gray-100 to-gray-300">
          Questions
        </span>
      </h2>
      <motion.div
        className="max-w-3xl mx-auto"
        variants={isMobile ? {} : containerVariants}
        initial="hidden"
        animate="visible"
      >
        {faqs.map((faq) => (
          <motion.div
            key={faq.id}
            className="glass-card rounded-xl mb-4"
            variants={itemVariants}
          >
            <button
              className="w-full flex justify-between items-center p-4 text-left"
              onClick={() => toggleFAQ(faq.id)}
              aria-expanded={openId === faq.id}
              aria-controls={`faq-answer-${faq.id}`}
            >
              <h3 className="text-lg font-semibold text-white">
                {faq.question}
              </h3>
              <FaChevronDown
                className={`text-white transition-transform duration-300 ${
                  openId === faq.id ? "rotate-180" : ""
                }`}
              />
            </button>
            <div
              id={`faq-answer-${faq.id}`}
              className={`p-4 pt-0 text-sm text-gray-200 ${
                openId === faq.id ? "block" : "hidden"
              }`}
            >
              {faq.answer}
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
};

export default FAQ;
