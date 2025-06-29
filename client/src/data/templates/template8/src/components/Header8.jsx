import { useState, useEffect } from "react";
import { FiGithub, FiLinkedin, FiTwitter, FiMenu, FiX } from "react-icons/fi";

const Header8 = ({ name, activeSection, social }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const navItems = [
    { name: "About", id: "about" },
    { name: "Skills", id: "skills" },
    { name: "Work", id: "experience" },
    { name: "Projects", id: "projects" },
    { name: "Contact", id: "contact" },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`md:fixed top-0 w-full z-50 transition-all duration-300 ${
        scrolled ? "bg-black/90 backdrop-blur-lg" : "bg-black/70"
      }`}
    >
      {/* Glowing bottom border */}
      <div
        className={`absolute bottom-0 left-0 h-0.5 w-full bg-gradient-to-r from-rose-500 to-violet-600 ${
          scrolled ? "opacity-100" : "opacity-70"
        }`}
      ></div>

      <div className="max-w-7xl mx-auto px-6 py-3 flex items-center justify-between">
        {/* Animated logo/text */}
        <div className="relative group">
          <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-rose-400 to-violet-500">
            {name}
          </span>
          <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-rose-400 group-hover:w-full transition-all duration-300"></span>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-1">
          {navItems.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={`relative px-4 py-2 font-mono text-sm rounded-full transition-all ${
                activeSection === item.id
                  ? "text-white bg-gradient-to-r from-rose-500/20 to-violet-600/20"
                  : "text-gray-400 hover:text-white hover:bg-gray-800/50"
              }`}
            >
              {item.name}
              {activeSection === item.id && (
                <span className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-2 h-2 bg-rose-400 rounded-full"></span>
              )}
            </a>
          ))}
        </nav>

        {/* Social Icons - Desktop */}
        <div className="hidden md:flex items-center gap-3">
          {social.map((item, index) => (
            <a
              key={index}
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-full text-gray-400 hover:text-white hover:bg-gray-800/50 transition-colors relative group"
            >
              {item.platform === "github" && <FiGithub size={18} />}
              {item.platform === "linkedin" && <FiLinkedin size={18} />}
              {item.platform === "twitter" && <FiTwitter size={18} />}
              <span className="absolute -bottom-6 left-1/2 transform -translate-x-1/2 text-xs bg-black text-white px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity">
                {item.platform}
              </span>
            </a>
          ))}
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden p-2 text-gray-400 hover:text-white focus:outline-none"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label="Toggle menu"
        >
          {isMenuOpen ? <FiX size={24} /> : <FiMenu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-black/95 backdrop-blur-lg border-t border-gray-800/50">
          <div className="max-w-7xl mx-auto px-6 py-4 flex flex-col items-end gap-4">
            {navItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`text-right px-4 py-2 font-mono text-lg ${
                  activeSection === item.id
                    ? "text-rose-400"
                    : "text-gray-400 hover:text-white"
                }`}
                onClick={() => setIsMenuOpen(false)}
              >
                {item.name}
              </a>
            ))}
            <div className="flex gap-4 mt-4">
              {social.map((item, index) => (
                <a
                  key={index}
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 text-gray-400 hover:text-white transition-colors"
                >
                  {item.platform === "github" && <FiGithub size={20} />}
                  {item.platform === "linkedin" && <FiLinkedin size={20} />}
                  {item.platform === "twitter" && <FiTwitter size={20} />}
                </a>
              ))}
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header8;
