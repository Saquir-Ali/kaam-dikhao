import { useEffect, useState } from "react";

const TerminalFooter12 = ({ prompt }) => {
  const [showCursor, setShowCursor] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setShowCursor((v) => !v);
    }, 600);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="mt-8 pt-4 border-t border-green-800 max-w-3xl mx-auto px-2 flex items-center gap-2 font-mono">
      <span className="text-green-600 whitespace-nowrap">{prompt}</span>
      <span
        aria-hidden="true"
        className={`text-green-400 transition-opacity select-none`}
        style={{ opacity: showCursor ? 1 : 0 }}
      >
        _
      </span>
    </div>
  );
};

export default TerminalFooter12;
