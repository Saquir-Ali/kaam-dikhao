import React from "react";
import { motion } from "framer-motion";
import { useMediaQuery } from "react-responsive";

const CTA = () => {
  const isMobile = useMediaQuery({ maxWidth: 768 });
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.3 } },
  };
  const childVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  return (
    <section className="relative bg-gradient-to-br from-gray-950 via-purple-950 to-blue-950 py-20 px-4 sm:px-6 lg:px-8">
      <motion.div
        className="max-w-3xl mx-auto text-center"
        variants={isMobile ? {} : containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.h2
          className="text-4xl font-bold text-white mb-4"
          variants={childVariants}
        >
          Ready to Build?
        </motion.h2>
        <motion.p
          className="text-lg text-gray-300 mb-6"
          variants={childVariants}
        >
          Create your professional portfolio today with Kaam Dikhao.
        </motion.p>
        <motion.a
          href="/create"
          className="glass-btn px-6 py-3 text-lg font-semibold rounded-md"
          variants={childVariants}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          Get Started
        </motion.a>
      </motion.div>
    </section>
  );
};

export default CTA;
