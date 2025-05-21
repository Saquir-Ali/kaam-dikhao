import { useEffect, useRef } from "react";

const GlitchEffect = () => {
  const ref = useRef(null);

  useEffect(() => {
    let lastUpdate = 0;
    const throttleDelay = 50; // Update every 50ms

    const handleMouseMove = (e) => {
      const now = Date.now();
      if (now - lastUpdate < throttleDelay) return;
      lastUpdate = now;

      if (ref.current) {
        const { clientX, clientY } = e;
        ref.current.style.setProperty("--x", `${clientX}px`);
        ref.current.style.setProperty("--y", `${clientY}px`);
      }
    };

    window.addEventListener("mousemove", handleMouseMove);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  return (
    <div
      ref={ref}
      className="fixed inset-0 pointer-events-none overflow-hidden"
      style={{
        "--x": "0px",
        "--y": "0px",
      }}
    >
      <div
        className="absolute w-[600px] h-[600px] rounded-full bg-neon-pink/15 blur-[60px] animate-pulse-slow"
        style={{
          transform: "translate(calc(var(--x) - 50%), calc(var(--y) - 50%))",
          left: "var(--x)",
          top: "var(--y)",
        }}
      />
      <div
        className="absolute w-[400px] h-[400px] rounded-full bg-neon-blue/15 blur-[50px] animate-pulse-slow"
        style={{
          transform:
            "translate(calc(var(--x) - 50% + 100px), calc(var(--y) - 50% + 100px))",
          left: "var(--x)",
          top: "var(--y)",
        }}
      />
    </div>
  );
};

export default GlitchEffect;
