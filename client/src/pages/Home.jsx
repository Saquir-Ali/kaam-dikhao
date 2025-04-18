import { Link } from "react-router-dom";
import heroImg from "../assets/hero-image5.png";
// Make sure your CSS with Tailwind directives and custom classes is imported
import "../index.css";
import Navbar from "../components/Navbar"; // Assuming Navbar component is correctly imported and styled

export default function Home() {
  // Get current year for footer
  const currentYear = new Date().getFullYear();

  return (
    // Using bg-gradient similar to hero for overall page background continuity
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-slate-50 to-white">
      {/* Navigation */}
      <Navbar /> {/* Assuming Navbar has sticky/fixed positioning if needed */}
      {/* --- Hero Section --- */}
      {/* Ensure hero-section class applies the cool background gradient */}
      <section className="hero-section flex flex-col md:flex-row items-center justify-center md:justify-between gap-8 min-h-[calc(100vh-4rem)]">
        {" "}
        {/* Adjust min-height if navbar height differs */}
        <div className="hero-text text-center md:text-left">
          {/* Added animation */}
          <h1 className="hero-heading animate-fadeInUp">
            {/* Use the span trick for gradient text if defined in hero-heading CSS */}
            Create <span>Stunning</span> Portfolios <br /> In Just Minutes 🚀
          </h1>
          {/* Added animation with delay */}
          <p className="hero-subtext animate-fadeInUp animation-delay-200">
            Choose from professional templates, customize with ease, and get
            your portfolio live instantly. Perfect for students and freshers!
          </p>
          {/* Added animation with delay */}
          <div className="mt-8 animate-fadeInUp animation-delay-400">
            {" "}
            {/* Wrapper div for button alignment */}
            <Link to="/templates">
              {/* Ensure hero-btn class has gradient and hover effects */}
              <button className="hero-btn inline-block">Get Started Now</button>
            </Link>
          </div>
        </div>
        {/* Added animation, shadow, rounding, and hover scale to image */}
        <img
          src={heroImg}
          alt="Portfolio Preview"
          className="hero-image w-full max-w-md lg:max-w-lg xl:max-w-xl mt-8 md:mt-0 rounded-xl shadow-2xl transform transition-transform duration-500 hover:scale-105 animate-fadeInUp animation-delay-600" // Enhanced image style + animation
        />
      </section>
      {/* --- Template Card Section --- */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
        {" "}
        {/* Increased padding */}
        <h2 className="text-4xl font-bold text-center text-slate-800 mb-12">
          {" "}
          {/* Increased size/margin */}
          Choose Your{" "}
          <span className="bg-gradient-to-r from-cyan-500 to-blue-600 bg-clip-text text-transparent">
            Style
          </span>
        </h2>
        {/* Added scroll-snap for smoother mobile scrolling */}
        <div className="flex space-x-6 overflow-x-auto scroll-smooth pb-6 px-2 md:grid md:grid-cols-3 md:gap-8 md:space-x-0 md:overflow-visible scroll-snap-type-x mandatory">
          {/* Card 1 - Added hover effects and snap alignment */}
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
              {/* Ensure template-btn has gradient and hover effects */}
              <button className="template-btn w-full">Use Template</button>
            </Link>
          </div>

          {/* Card 2 - Added hover effects and snap alignment */}
          <div className="template-card min-w-[300px] md:min-w-0 scroll-snap-align-center transform transition-all duration-300 ease-in-out hover:scale-[1.03] hover:shadow-xl hover:shadow-blue-500/20">
            {" "}
            {/* Different shadow color variation */}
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

          {/* Card 3 - Added hover effects and snap alignment */}
          <div className="template-card min-w-[300px] md:min-w-0 scroll-snap-align-center transform transition-all duration-300 ease-in-out hover:scale-[1.03] hover:shadow-xl hover:shadow-indigo-500/20">
            {" "}
            {/* Different shadow color variation */}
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
      {/* Ensure bg uses a cool gradient or appropriate color from your theme */}
      <section className="bg-gradient-to-br from-slate-50 to-blue-50 py-20 px-6">
        {" "}
        {/* Increased padding */}
        <h2 className="text-4xl font-bold text-center text-slate-800 mb-16">
          {" "}
          {/* Increased size/margin */}
          Get Your Portfolio Live in 3 Easy Steps
        </h2>
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* Step 1 - Added hover scale */}
          <div className="how-card transform transition-transform duration-300 hover:scale-105">
            {/* Ensure step-number class has gradient background */}
            <div className="step-number">1</div>
            <h3 className="step-title">Choose a Template</h3>
            <p className="step-text">
              Browse our curated collection of modern portfolio designs and
              select one that fits your style.
            </p>
          </div>

          {/* Step 2 - Added hover scale */}
          <div className="how-card transform transition-transform duration-300 hover:scale-105">
            <div className="step-number">2</div>
            <h3 className="step-title">Customize Your Info</h3>
            <p className="step-text">
              Add your details, links, projects, and profile with our
              easy-to-use editor.
            </p>
          </div>

          {/* Step 3 - Added hover scale */}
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
      {/* Ensure footer class uses appropriate background and footer-* classes have gradient/cool colors */}
      <footer className="footer">
        <div className="footer-container">
          {/* Logo & Tagline */}
          <div>
            {/* Ensure footer-brand uses gradient */}
            <h2 className="footer-brand">Kaam Dikhao 💼</h2>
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
              {/* Consider if '/profile' is needed for non-logged-in users */}
              {/* <li><Link to="/profile" className="footer-link">Profile</Link></li> */}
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
