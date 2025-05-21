import { useEffect, useState } from "react";

const Footer11 = ({ name }) => {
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
        <p>
          powered by <span className="text-magenta-400">{name}</span> • AI
          Terminal v11
        </p>
        <p className="text-cyan-500 animate-pulse inline-block mt-2">█</p>
      </div>
    </footer>
  );
};

export default Footer11;
