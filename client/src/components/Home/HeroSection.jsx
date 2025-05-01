import { useEffect, useState, lazy, Suspense } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { useMediaQuery } from "react-responsive";
import Tilt from "react-parallax-tilt";
import { FaRocket } from "react-icons/fa";

const Lottie = lazy(() => import("lottie-react"));
import animationData from "../../assets/coding-lottie.json";

const HeroSection = () => {
  const [text, setText] = useState("");
  const fullText = "Launch Stellar Portfolios Now";
  const isMobile = useMediaQuery({ maxWidth: 768 });

  useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      setText(fullText.slice(0, index));
      index++;
      if (index > fullText.length) clearInterval(interval);
    }, 100);
    return () => clearInterval(interval);
  }, []);

  const containerVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, staggerChildren: 0.2 },
    },
  };

  const childVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <section className="hero-section flex flex-col md:flex-row items-center justify-between gap-12 min-h-[calc(100vh-4rem)] px-8 md:px-20 py-16 relative">
      <motion.div
        className="hero-text max-w-lg text-center md:text-left z-10"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.h1
          className="hero-heading text-4xl md:text-6xl font-extrabold leading-tight mb-4 bg-gradient-to-r from-cyan-400 via-purple-400 to-blue-500 bg-clip-text text-transparent"
          variants={childVariants}
          role="heading"
          aria-level="1"
        >
          {text}
          <span className="animate-pulse">|</span>
        </motion.h1>
        <motion.p
          className="hero-subtext text-lg text-gray-200 mb-6"
          variants={childVariants}
        >
          Craft futuristic portfolios with our neon-charged templates. Go live
          in a flash!
        </motion.p>
        <motion.div variants={childVariants}>
          <Link to="/templates">
            <button
              className="hero-btn flex items-center justify-center gap-2 px-8 py-4 text-white text-lg rounded-xl backdrop-blur-md border border-cyan-400/40 shadow-lg transition-all duration-300 hover:shadow-cyan-400/50"
              aria-label="Start creating your portfolio"
            >
              <FaRocket /> Get Started
            </button>
          </Link>
        </motion.div>
      </motion.div>
      <div className="w-full max-w-md lg:max-w-lg relative">
        {isMobile ? (
          <Suspense
            fallback={
              <div className="w-full h-64 bg-gray-900/50 rounded-2xl"></div>
            }
          >
            <div className="backdrop-blur-md bg-white/10 rounded-2xl p-4 border border-cyan-400/40 shadow-lg">
              <Lottie
                animationData={animationData}
                loop={true}
                className="w-full h-auto"
              />
            </div>
          </Suspense>
        ) : (
          <Tilt
            tiltMaxAngleX={10}
            tiltMaxAngleY={10}
            perspective={1000}
            scale={1.03}
          >
            <Suspense
              fallback={
                <div className="w-full h-64 bg-gray-900/50 rounded-2xl"></div>
              }
            >
              <div className="backdrop-blur-md bg-white/10 rounded-2xl p-4 border border-cyan-400/40 shadow-lg">
                <Lottie
                  animationData={animationData}
                  loop={true}
                  className="w-full h-auto"
                />
              </div>
            </Suspense>
          </Tilt>
        )}
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-cyan-400/20 to-blue-500/20 rounded-2xl blur-3xl opacity-40" />
      </div>
    </section>
  );
};

export default HeroSection;
