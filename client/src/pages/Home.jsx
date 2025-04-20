import { Link } from "react-router-dom";
import heroImg from "../assets/hero-image5.png";
// Make sure your CSS with Tailwind directives and custom classes is imported
import "../index.css";
import Navbar from "../components/Navbar";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

import templates from "../data/dummyTemplates"; // Adjust path if needed

export default function Home() {
  // Get current year for footer
  const currentYear = new Date().getFullYear();

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-slate-50 to-white">
      {/* Navigation */}
      <Navbar />
      {/* --- Hero Section --- */}
      <section className="hero-section flex flex-col md:flex-row items-center justify-center md:justify-between gap-8 min-h-[calc(100vh-4rem)]">
        {" "}
        <div className="hero-text text-center md:text-left">
          <h1 className="hero-heading animate-fadeInUp">
            Create <span>Stunning</span> Portfolios <br /> In Just Minutes 🚀
          </h1>

          <p className="hero-subtext animate-fadeInUp animation-delay-200">
            Choose from professional templates, customize with ease, and get
            your portfolio live instantly. Perfect for students and freshers!
          </p>

          <div className="mt-8 animate-fadeInUp animation-delay-400">
            {" "}
            <Link to="/templates">
              <button className="hero-btn inline-block">Get Started Now</button>
            </Link>
          </div>
        </div>
        <img
          src={heroImg}
          alt="Portfolio Preview"
          className="hero-image w-full max-w-md lg:max-w-lg xl:max-w-xl mt-8 md:mt-0 rounded-xl shadow-2xl transform transition-transform duration-500 hover:scale-105 animate-fadeInUp animation-delay-600" // Enhanced image style + animation
        />
      </section>

      {/* --- Template Card Section --- */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <h2 className="text-4xl font-bold text-center text-slate-800 mb-12">
          Choose Your{" "}
          <span className="bg-gradient-to-r from-cyan-500 to-blue-600 bg-clip-text text-transparent">
            Style
          </span>
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {templates.map((template, index) => (
            <div
              className="template-card flex flex-col justify-between p-4 bg-white rounded-2xl shadow-md border"
              key={index}
            >
              <div className="relative">
                <img
                  src={template.image}
                  alt={template.title}
                  className="rounded-lg shadow-sm mb-4 object-cover h-[220px] w-full"
                />
                <div className="absolute top-2 right-2 bg-pink-600 text-white text-xs font-semibold px-3 py-1 rounded-full shadow">
                  ₹100 / 3 Months
                </div>
              </div>
              <h3 className="text-xl font-semibold text-slate-800 mb-4">
                {template.title}
              </h3>
              <div className="mt-auto flex justify-between gap-3">
                <Link to={`/preview/template${template.id}`} className="w-1/3">
                  <button className="template-btn w-full">Preview</button>
                </Link>

                <Link to={`/create?template=${template.id}`} className="w-2/3">
                  <button className="template-btn w-full">
                    Create Your Own
                  </button>
                </Link>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link to="/templates">
            <button className="template-btn">View All Templates</button>
          </Link>
        </div>
      </section>

      {/* --- How It Works Section --- */}
      <section className="bg-gradient-to-br from-slate-50 to-blue-50 py-20 px-6">
        {" "}
        <h2 className="text-4xl font-bold text-center text-slate-800 mb-16">
          {" "}
          Get Your Portfolio Live in 3 Easy Steps
        </h2>
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10">
          <div className="how-card transform transition-transform duration-300 hover:scale-105">
            <div className="step-number">1</div>
            <h3 className="step-title">Choose a Template</h3>
            <p className="step-text">
              Browse our curated collection of modern portfolio designs and
              select one that fits your style.
            </p>
          </div>

          <div className="how-card transform transition-transform duration-300 hover:scale-105">
            <div className="step-number">2</div>
            <h3 className="step-title">Customize Your Info</h3>
            <p className="step-text">
              Add your details, links, projects, and profile with our
              easy-to-use editor.
            </p>
          </div>

          <div className="how-card transform transition-transform duration-300 hover:scale-105">
            <div className="step-number">3</div>
            <h3 className="step-title">Share Your Portfolio</h3>
            <p className="step-text">
              Get a live link instantly. Share it with recruiters, friends, or
              on social media.
            </p>
          </div>
        </div>
      </section>
      {/* --- Footer --- */}
      <footer className="footer">
        <div className="footer-container">
          <div>
            <h2 className="footer-brand">Kaam Dikhao</h2>
            <p className="footer-description">
              Build your stunning portfolio in minutes. Free, fast, and
              powerful.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="footer-section-title">Quick Links</h3>
            <ul className="footer-links">
              <li>
                <Link to="/" className="footer-link">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="footer-link">
                  About
                </Link>
              </li>
              <li>
                <Link to="/templates" className="footer-link">
                  Templates
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact / Socials */}
          <div>
            <h3 className="footer-section-title">Get in Touch</h3>
            <ul className="footer-links">
              <li>
                <a href="mailto:support@kaamdikhao.in" className="footer-link">
                  support@kaamdikhao.in
                </a>
              </li>
              {/* Add actual links */}
              <li>
                <a href="#" className="footer-link">
                  LinkedIn
                </a>
              </li>
              <li>
                <a href="#" className="footer-link">
                  Twitter
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-copyright">
          &copy; {currentYear} Kaam Dikhao. All rights reserved.
        </div>
      </footer>
    </div>
  );
}
