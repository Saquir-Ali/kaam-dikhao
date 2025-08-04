import { useEffect, useState } from "react";
import { FiHeart } from "react-icons/fi";

const Footer11 = ({ name = "Your Name" }) => {
  const [timestamp, setTimestamp] = useState("");

  useEffect(() => {
    const now = new Date();
    const format = now.toLocaleString("en-US", {
      weekday: "short",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
    setTimestamp(format);
  }, []);

  return (
    <footer className="pt-16 pb-10 text-sm text-cyan-400 font-mono text-center border-t border-cyan-800/20 mt-20">
      <div className="space-y-2">
        <p className="text-magenta-400">// uplink terminated</p>
        <p>
          session closed @ <span className="text-cyan-200">{timestamp}</span>
        </p>
        <p className="flex flex-wrap items-center justify-center gap-x-1 gap-y-1 text-cyan-300">
          <span className="font-semibold">
            {name}&apos;s Portfolio — Made with
          </span>
          <FiHeart className="text-pink-400 mx-1" aria-label="love" />
          <span>
            and{" "}
            <a
              href="https://www.nextlayertech.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-cyan-400 underline hover:text-magenta-400"
              aria-label="Visit NextLayer website"
            >
              NextLayer
            </a>
          </span>
        </p>
        <p className="text-cyan-500 animate-pulse inline-block mt-2">█</p>
      </div>
    </footer>
  );
};

export default Footer11;
