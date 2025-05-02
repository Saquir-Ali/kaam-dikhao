import React from "react";
import { motion } from "framer-motion";
import { useMediaQuery } from "react-responsive";
import Lottie from "lottie-react";
import animationData from "../../assets/coding-lottie.json";
import ParticleBackground from "../../data/templates/template4/src/components/ParticleBackground";

const Hero = () => {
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
      <ParticleBackground />
      <motion.div
        className="max-w-6xl mx-auto flex flex-col md:flex-row items-center"
        variants={isMobile ? {} : containerVariants}
        initial="hidden"
        animate="visible"
      >
        <div className="md:w-1/2 text-center md:text-left mb-8 md:mb-0">
          <motion.h1
            className="text-4xl font-bold text-white mb-4"
            variants={childVariants}
          >
            Craft Your Stellar Portfolio
          </motion.h1>
          <motion.p
            className="text-lg text-gray-300 mb-6"
            variants={childVariants}
          >
            Build professional portfolios effortlessly with Kaam Dikhao.
          </motion.p>
          <motion.a
            href="/create"
            className="glass-btn px-6 py-3 text-lg font-semibold rounded-md"
            variants={childVariants}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Start Now
          </motion.a>
        </div>
        <motion.div className="md:w-1/2" variants={childVariants}>
          <Lottie
            animationData={animationData}
            loop={true}
            className="max-w-full h-[300px] md:h-[400px]"
          />
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Hero;
