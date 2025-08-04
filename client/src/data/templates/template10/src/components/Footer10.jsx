import { FiArrowUp, FiHeart } from "react-icons/fi";

const Footer10 = ({ name = "" }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="pt-10 border-t border-neutral-800 text-sm text-gray-400 text-center">
      <div className="flex flex-col items-center gap-3">
        <div className="w-24 h-1 bg-gradient-to-r from-pink-500 via-fuchsia-500 to-purple-500 rounded-full mb-2" />
        {/* Unified Branding Line */}
        <div className="font-mono flex flex-wrap items-center justify-center gap-x-1 gap-y-1 text-sm sm:text-base">
          <span className="font-semibold">{name}&apos;s Portfolio — Made with</span>
          <FiHeart className="inline text-pink-400 mx-1" aria-label="love" />
          <span>
            and{" "}
            <a
              href="https://www.nextlayertech.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-cyan-400 underline hover:text-pink-400"
              aria-label="Visit NextLayer website"
            >
              NextLayer
            </a>
          </span>
        </div>
        {/* Scroll to Top Button */}
        <button
          onClick={scrollToTop}
          className="text-pink-400 hover:text-pink-300 transition flex items-center gap-1 mt-1"
        >
          Scroll to top <FiArrowUp size={14} />
        </button>
      </div>
    </footer>
  );
};

export default Footer10;
