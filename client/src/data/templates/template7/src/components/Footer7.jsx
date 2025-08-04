import { FiArrowUp, FiHeart } from "react-icons/fi";

const Footer7 = ({ name = "Your Name" }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-neutral-900 text-gray-400 border-t border-gray-800 text-sm">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 flex flex-col gap-y-6 md:flex-row md:items-center md:justify-between">
        {/* Attribution line only */}
        <div className="flex flex-col items-center md:items-start">
          <span className="font-mono text-gray-400 flex flex-wrap items-center gap-x-1 gap-y-1 text-sm sm:text-base text-center md:text-left">
            <span className="font-semibold">
              {name}&apos;s Portfolio — Made with
            </span>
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
          </span>
        </div>

        {/* Right: Scroll to Top */}
        <div className="flex justify-center md:justify-end">
          <button
            onClick={scrollToTop}
            className="flex items-center gap-1 text-white hover:text-green-400 transition px-3 py-2 rounded"
            aria-label="Scroll to top"
          >
            <span className="hidden sm:inline">scroll to top</span>
            <FiArrowUp className="mt-[2px]" size={16} />
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer7;
