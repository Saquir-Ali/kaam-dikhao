import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useMediaQuery } from "react-responsive";
import { FaChevronDown, FaQuestionCircle } from "react-icons/fa";

const faqs = [
  {
    id: 1,
    question: "How do I start creating my portfolio?",
    answer:
      "Simply sign up, choose from our collection of stunning templates, customize it with our intuitive editor, and publish with one click to get your unique portfolio link.",
  },
  {
    id: 2,
    question: "Are all templates free to use?",
    answer:
      "We offer a selection of free templates to get you started, plus premium templates with advanced features. All templates come with our 30-day satisfaction guarantee.",
  },
  {
    id: 3,
    question: "Is my portfolio mobile-friendly?",
    answer:
      "Absolutely! Every portfolio created with Next Layer is fully responsive and looks perfect on all devices - smartphones, tablets, and desktops.",
  },
  {
    id: 4,
    question: "Can I change templates later?",
    answer:
      "Yes, you can switch templates anytime without losing your content. Our system seamlessly transfers your information to the new design.",
  },
  {
    id: 5,
    question: "How do I share my portfolio?",
    answer:
      "You'll get a unique, permanent link to share anywhere. We will also provide social media sharing buttons and QR code download options.",
  },
  {
    id: 6,
    question: "What if I need help with customization?",
    answer:
      "Our 24/7 support team is ready to assist you. We also offer premium customization services if you want a completely unique design.",
  },
];

const FAQ = () => {
  const isMobile = useMediaQuery({ maxWidth: 768 });
  const [openId, setOpenId] = useState(1);

  const toggleFAQ = (id) => {
    setOpenId(openId === id ? null : id);
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: [0.16, 1, 0.3, 1],
      },
    },
  };

  const answerVariants = {
    hidden: { opacity: 0, height: 0 },
    visible: {
      opacity: 1,
      height: "auto",
      transition: {
        duration: 0.4,
        ease: "easeOut",
      },
    },
    exit: {
      opacity: 0,
      height: 0,
      transition: {
        duration: 0.3,
        ease: "easeIn",
      },
    },
  };

  return (
    <section className="relative bg-gradient-to-br from-[#0b1120] via-[#112239] to-[#181f2b] py-24 px-4 sm:px-6 lg:px-8 overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 rounded-full bg-cyan-500 blur-3xl opacity-30 animate-pulse" />
        <div className="absolute bottom-1/3 right-1/3 w-72 h-72 rounded-full bg-blue-500 blur-3xl opacity-20" />
      </div>

      {/* Section header */}
      <div className="relative z-10 max-w-4xl mx-auto text-center mb-16">
        <motion.h2
          className="text-4xl md:text-5xl font-bold text-white mb-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          Need{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-sky-400 to-blue-500 animate-gradient-x">
            Answers?
          </span>
        </motion.h2>
        <motion.p
          className="text-xl text-gray-300/90 max-w-3xl mx-auto"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.6 }}
        >
          Here are some common questions about creating your perfect portfolio
        </motion.p>
      </div>

      {/* FAQ items */}
      <motion.div
        className="relative z-10 max-w-3xl mx-auto"
        variants={isMobile ? {} : containerVariants}
        initial="hidden"
        animate="visible"
      >
        {faqs.map((faq) => (
          <motion.div
            key={faq.id}
            className="group relative rounded-xl overflow-hidden p-0.5 bg-gradient-to-br from-cyan-500/20 via-blue-500/10 to-sky-500/10 shadow-xl mb-4"
            variants={itemVariants}
            whileHover={{ y: -2 }}
          >
            <div className="h-full bg-gradient-to-br from-gray-900 to-gray-800/90 rounded-xl backdrop-blur-sm border border-gray-800/50">
              <button
                className="w-full flex justify-between items-center p-6 text-left"
                onClick={() => toggleFAQ(faq.id)}
                aria-expanded={openId === faq.id}
                aria-controls={`faq-answer-${faq.id}`}
              >
                <div className="flex items-start gap-4">
                  <FaQuestionCircle className="text-cyan-400 mt-1 flex-shrink-0" />
                  <h3 className="text-lg font-bold text-white text-left">
                    {faq.question}
                  </h3>
                </div>
                <FaChevronDown
                  className={`text-cyan-400 transition-transform duration-300 ${
                    openId === faq.id ? "rotate-180" : ""
                  }`}
                />
              </button>

              <AnimatePresence>
                {openId === faq.id && (
                  <motion.div
                    id={`faq-answer-${faq.id}`}
                    className="overflow-hidden"
                    variants={answerVariants}
                    initial="hidden"
                    animate="visible"
                    exit="exit"
                  >
                    <div className="px-6 pb-6 ml-9 text-gray-300">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        ))}
      </motion.div>

      {/* CTA */}
      <motion.div
        className="relative z-10 mt-16 text-center"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8, duration: 0.6 }}
      >
        <p className="text-gray-300 mb-6">Still have questions?</p>
        <a
          href="/contact"
          className="inline-block px-8 py-3 text-lg font-semibold rounded-xl bg-gradient-to-r from-cyan-600/90 to-blue-600/90 hover:from-cyan-500 hover:to-blue-500 text-white transition-all duration-300 shadow-md hover:shadow-cyan-500/30"
        >
          Contact Our Support Team
        </a>
      </motion.div>
    </section>
  );
};

export default FAQ;
