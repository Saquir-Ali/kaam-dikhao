import { useEffect, useRef } from "react";

const GlitchEffect = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    let width, height;
    let animationId;

    function resize() {
      if (!canvas) return;
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width;
      canvas.height = height;
    }

    resize();

    window.addEventListener("resize", resize);

    function draw() {
      if (!ctx) return;
      ctx.clearRect(0, 0, width, height);

      // Background: dark with subtle transparent overlay for static noise effect
      ctx.fillStyle = "rgba(0, 10, 15, 0.8)";
      ctx.fillRect(0, 0, width, height);

      // Horizontal scanlines
      for (let y = 0; y < height; y += 3) {
        ctx.strokeStyle = `rgba(100, 255, 255, ${Math.random() * 0.03})`;
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      // Random translucent glitch blocks
      if (Math.random() > 0.95) {
        ctx.fillStyle = `rgba(150, 255, 255, ${Math.random() * 0.1})`;
        ctx.fillRect(
          Math.random() * width,
          Math.random() * height,
          Math.random() * 300,
          Math.random() * 50
        );
      }

      animationId = requestAnimationFrame(draw);
    }

    draw();

    return () => {
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(animationId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 w-full h-full pointer-events-none z-[-1] opacity-70"
    />
  );
};

export default GlitchEffect;
