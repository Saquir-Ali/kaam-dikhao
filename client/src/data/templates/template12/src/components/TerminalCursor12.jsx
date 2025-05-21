import { useState, useEffect } from "react";

const TerminalCursor12 = () => {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setVisible((v) => !v);
    }, 500);
    return () => clearInterval(interval);
  }, []);

  return (
    <div
      className="fixed w-3 h-6 bg-cyan-400 z-50 pointer-events-none"
      style={{
        opacity: visible ? 1 : 0,
        transition: "opacity 0.1s ease",
        top: "50%",
        left: "50%",
        transform: "translate(-50%, -50%)",
      }}
    />
  );
};

export default TerminalCursor12;
