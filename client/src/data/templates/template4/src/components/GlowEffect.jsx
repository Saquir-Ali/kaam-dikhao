import { useEffect, useRef } from "react";

const GlowEffect = () => {
  const ref = useRef(null);

  useEffect(() => {
    const handleMouseMove = (e) => {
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
        className="absolute w-[800px] h-[800px] rounded-full bg-cyan-500/10 blur-[100px]"
        style={{
          transform: "translate(calc(var(--x) - 50%), calc(var(--y) - 50%)",
          left: "var(--x)",
          top: "var(--y)",
        }}
      />
      <div
        className="absolute w-[600px] h-[600px] rounded-full bg-purple-500/10 blur-[80px]"
        style={{
          transform:
            "translate(calc(var(--x) - 50% + 100px), calc(var(--y) - 50% + 100px)",
          left: "var(--x)",
          top: "var(--y)",
        }}
      />
    </div>
  );
};

export default GlowEffect;
