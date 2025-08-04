import React from "react";
import { motion } from "framer-motion";
import { useMediaQuery } from "react-responsive";
import Lottie from "lottie-react";
import animationData from "../../../assets/coding-lottie.json";
import ParticleBackground from "../../../data/templates/template4/src/components/ParticleBackground";

import {
  TESTIMONIALS_PHOTO_1,
  TESTIMONIALS_PHOTO_2,
  TESTIMONIALS_PHOTO_3,
  MOSIN_PHOTO_URI,
  ALI_PHOTO_URI,
} from "../../../config/constantConfig"; // Replace with actual path

const TESTIMONIALS_PHOTOS = [
  TESTIMONIALS_PHOTO_1,
  TESTIMONIALS_PHOTO_2,
  TESTIMONIALS_PHOTO_3,
  MOSIN_PHOTO_URI,
  ALI_PHOTO_URI,

];

const Hero = ({ trustedUser }) => {
  const isMobile = useMediaQuery({ maxWidth: 768 });

  const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] },
    },
  };

  return (
    <section className="relative min-h-screen bg-gradient-to-br from-[#0b1120] via-[#112239] to-[#181f2b] overflow-hidden flex items-center justify-center pt-20 pb-16">
      <ParticleBackground particleDensity={isMobile ? 30 : 60} />
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent z-0" />
      <div className="relative z-10 max-w-7xl w-full px-6 flex flex-col-reverse md:flex-row items-center justify-between gap-10">
        {/* Text Section */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={{ visible: { transition: { staggerChildren: 0.25 } } }}
          className="md:w-1/2 space-y-6 text-center md:text-left"
        >
          <motion.h1
            className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-tight"
            variants={fadeInUp}
          >
            Build Your
            <br />
            <span className="bg-gradient-to-r from-cyan-400 via-sky-400 to-blue-500 bg-clip-text text-transparent animate-gradient-x">
              Personal Portfolio
            </span>
          </motion.h1>

          <motion.p
            className="text-lg sm:text-xl text-gray-300 max-w-xl mx-auto md:mx-0"
            variants={fadeInUp}
          >
            Choose a template, customize your style, and publish a stunning
            portfolio — all in minutes.
          </motion.p>

          <motion.div variants={fadeInUp}>
            <a
              href="/templates"
              className="hero-btn inline-block px-10 py-4 text-lg font-semibold rounded-xl mt-4"
            >
              <span className="relative z-10 flex items-center justify-center">
                Start Building Free
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-6 w-6 ml-3 inline"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                >
                  <path
                    fillRule="evenodd"
                    d="M10.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L12.586 11H5a1 1 0 110-2h7.586l-2.293-2.293a1 1 0 010-1.414z"
                    clipRule="evenodd"
                  />
                </svg>
              </span>
              <span className="hero-btn-glow"></span>
            </a>
          </motion.div>

          {/* Trust Badge */}
          <motion.div
            className="trust-badge mt-8 mx-auto md:mx-0"
            variants={fadeInUp}
          >
            <div className="flex items-center">
              <div className="flex -space-x-2 mr-3">
                {TESTIMONIALS_PHOTOS.map((url, i) => (
                  <img
                    key={i}
                    src={url}
                    alt={`User ${i + 1}`}
                    className="user-avatar w-8 h-8 rounded-full ring-2 ring-white shadow object-cover"
                    loading="lazy"
                  />
                ))}
              </div>
              <span>
                Trusted by <span className="text-white font-semibold">{trustedUser + "+" || "100+"}</span> creators
              </span>
            </div>
          </motion.div>
        </motion.div>

        {/* Lottie Animation */}
        <motion.div
          className="md:w-1/2 relative flex justify-center items-center"
          variants={fadeInUp}
        >
          <div className="absolute w-[28rem] h-[28rem] rounded-full bg-gradient-to-r from-cyan-400/20 via-blue-400/15 to-purple-400/10 blur-3xl animate-pulse" />
          <div className="relative z-10 w-full max-w-xl mx-auto">
            <Lottie animationData={animationData} loop={true} />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
