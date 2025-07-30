import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { FaLinkedin, FaTwitter, FaGithub, FaEnvelope } from "react-icons/fa";
import "../../../styles/index.css";
import {
  PLATFORM_EMAIL,
  PLATFORM_GITHUB,
  PLATFORM_LINKDIN,
  PLATFORM_TWITTER,
} from "../../../../src/config/constantConfig";

const Footer = () => {
  const currentYear = new Date().getFullYear();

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

  return (
    <footer className="footer relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute bottom-0 left-0 w-64 h-64 rounded-full bg-cyan-500 blur-3xl opacity-20" />
        <div className="absolute top-0 right-0 w-72 h-72 rounded-full bg-blue-500 blur-3xl opacity-15" />
      </div>

      <motion.div
        className="footer-container relative z-10"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Brand section */}
        <motion.div variants={itemVariants}>
          <h2 className="footer-brand">NextLayer</h2>
          <p className="footer-description">
            Build your stunning portfolio in minutes. Free, fast, and powerful.
          </p>
          <div className="flex justify-center md:justify-start gap-4 mt-6">
            <motion.a
              href={PLATFORM_LINKDIN}
              className="footer-social-link"
              whileHover={{ y: -3 }}
            >
              <FaLinkedin className="text-lg" />
            </motion.a>
            <motion.a
              href={PLATFORM_TWITTER}
              className="footer-social-link"
              whileHover={{ y: -3 }}
            >
              <FaTwitter className="text-lg" />
            </motion.a>
            <motion.a
              href={PLATFORM_GITHUB}
              className="footer-social-link"
              whileHover={{ y: -3 }}
            >
              <FaGithub className="text-lg" />
            </motion.a>
            <motion.a
              href={`mailto:${PLATFORM_EMAIL}`}
              className="footer-social-link"
              whileHover={{ y: -3 }}
            >
              <FaEnvelope className="text-lg" />
            </motion.a>
          </div>
        </motion.div>

        {/* Quick Links */}
        <motion.div variants={itemVariants}>
          <h3 className="footer-section-title">Quick Links</h3>
          <ul className="footer-links">
            <motion.li variants={itemVariants}>
              <Link to="/" className="footer-link">
                Home
              </Link>
            </motion.li>
            <motion.li variants={itemVariants}>
              <Link to="/about" className="footer-link">
                About Us
              </Link>
            </motion.li>
            <motion.li variants={itemVariants}>
              <Link to="/contact-us" className="footer-link">
                Contact Us
              </Link>
            </motion.li>
          </ul>
        </motion.div>

        {/* Resources: Policy links as real links */}
        <motion.div variants={itemVariants}>
          <h3 className="footer-section-title">Resources</h3>
          <ul className="footer-links">
            <motion.li variants={itemVariants}>
              <a href="https://merchant.razorpay.com/policy/QK2P2oMhfphxri/terms" className="footer-link">
                Terms and Conditions 
              </a>
            </motion.li>
            <motion.li variants={itemVariants}>
              <a href="https://merchant.razorpay.com/policy/QK2P2oMhfphxri/privacy" className="footer-link">
                Privacy policy
              </a>
            </motion.li>
            <motion.li variants={itemVariants}>
              <a href="https://merchant.razorpay.com/policy/QK2P2oMhfphxri/refund" className="footer-link">
                Refunds/Cancellations
              </a>
            </motion.li>
            <motion.li variants={itemVariants}>
              <Link to="/docs" className="footer-link">
                Documentation
              </Link>
            </motion.li>
          </ul>
        </motion.div>
      </motion.div>

      <motion.div
        className="footer-copyright relative z-10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
      >
        &copy; {currentYear} NextLayer. All rights reserved.
        <span className="block mt-1 text-xs opacity-70">Made with ❤️ in India</span>
      </motion.div>
    </footer>
  );
};

export default Footer;
