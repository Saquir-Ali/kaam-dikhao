import { useEffect, useRef } from "react";

const GlitchBackground8 = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const glitch = () => {
      ctx.fillStyle = "rgba(0, 0, 0, 0.1)";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Glitch lines
      for (let i = 0; i < 10; i++) {
        const y = Math.random() * canvas.height;
        const h = Math.random() * 10;
        ctx.fillStyle = `rgba(100, 255, 255, ${Math.random() * 0.2})`;
        ctx.fillRect(0, y, canvas.width, h);
      }

      // Random glitch blocks
      if (Math.random() > 0.9) {
        const x = Math.random() * canvas.width;
        const y = Math.random() * canvas.height;
        const w = Math.random() * 200;
        const h = Math.random() * 100;
        ctx.fillStyle = `rgba(255, 0, 255, ${Math.random() * 0.3})`;
        ctx.fillRect(x, y, w, h);
      }
    };

    const interval = setInterval(glitch, 100);
    return () => clearInterval(interval);
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 w-full h-full pointer-events-none opacity-30 z-0"
    />
  );
};

export default GlitchBackground8;
