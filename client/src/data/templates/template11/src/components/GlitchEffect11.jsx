import { useEffect, useRef } from "react";

const GlitchEffect12 = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const drawGlitch = () => {
      // Dark background with subtle noise
      ctx.fillStyle = "rgba(0, 10, 15, 0.8)";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Scanlines
      for (let y = 0; y < canvas.height; y += 3) {
        ctx.strokeStyle = `rgba(100, 255, 255, ${Math.random() * 0.03})`;
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(canvas.width, y);
        ctx.stroke();
      }

      // Random glitch blocks
      if (Math.random() > 0.97) {
        ctx.fillStyle = `rgba(150, 255, 255, ${Math.random() * 0.1})`;
        ctx.fillRect(
          Math.random() * canvas.width,
          Math.random() * canvas.height,
          Math.random() * 300,
          Math.random() * 50
        );
      }
    };

    const interval = setInterval(drawGlitch, 100);
    return () => clearInterval(interval);
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="mt-10 md:mt-0 fixed inset-0 w-full h-full pointer-events-none z-0 opacity-70"
    />
  );
};

export default GlitchEffect12;
