import { Link } from "react-router-dom";
import heroImg from "../assets/hero-image5.png";
// Make sure your CSS with Tailwind directives and custom classes is imported
import "../index.css";
import Navbar from "../components/Navbar";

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
        {" "}
        <h2 className="text-4xl font-bold text-center text-slate-800 mb-12">
          {" "}
          Choose Your{" "}
          <span className="bg-gradient-to-r from-cyan-500 to-blue-600 bg-clip-text text-transparent">
            Style
          </span>
        </h2>
        <div className="flex space-x-6 overflow-x-auto scroll-smooth pb-6 px-2 md:grid md:grid-cols-3 md:gap-8 md:space-x-0 md:overflow-visible scroll-snap-type-x mandatory">
          {/* Card 1  */}
          <div className="template-card min-w-[300px] md:min-w-0 scroll-snap-align-center transform transition-all duration-300 ease-in-out hover:scale-[1.03] hover:shadow-xl hover:shadow-cyan-500/20">
            <img
              src="/templates/template11.png" // Ensure these paths are correct
              alt="Creative Designer Template"
              className="rounded-lg shadow-md mb-4 object-cover h-[220px] w-full" // Slightly larger image
            />
            <h3 className="text-xl font-semibold text-slate-800 mb-3">
              Creative Designer
            </h3>
            <Link to="/create?template=1">
              <button className="template-btn w-full">Use Template</button>
            </Link>
          </div>

          {/* Card 2  */}
          <div className="template-card min-w-[300px] md:min-w-0 scroll-snap-align-center transform transition-all duration-300 ease-in-out hover:scale-[1.03] hover:shadow-xl hover:shadow-blue-500/20">
            {" "}
            <img
              src="/templates/template2.png" // Ensure these paths are correct
              alt="Modern Developer Template"
              className="rounded-lg shadow-md mb-4 object-cover h-[220px] w-full"
            />
            <h3 className="text-xl font-semibold text-slate-800 mb-3">
              Modern Developer
            </h3>
            <Link to="/create?template=2">
              <button className="template-btn w-full">Use Template</button>
            </Link>
          </div>

          {/* Card 3  */}
          <div className="template-card min-w-[300px] md:min-w-0 scroll-snap-align-center transform transition-all duration-300 ease-in-out hover:scale-[1.03] hover:shadow-xl hover:shadow-indigo-500/20">
            {" "}
            <img
              src="/templates/template13.png" // Ensure these paths are correct
              alt="Minimal Analyst Template"
              className="rounded-lg shadow-md mb-4 object-cover h-[220px] w-full"
            />
            <h3 className="text-xl font-semibold text-slate-800 mb-3">
              Minimal Analyst
            </h3>
            <Link to="/create?template=3">
              <button className="template-btn w-full">Use Template</button>
            </Link>
          </div>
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
