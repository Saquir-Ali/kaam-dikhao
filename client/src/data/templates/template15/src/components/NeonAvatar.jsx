import { useEffect, useRef } from "react";
import { motion } from "framer-motion";

const NeonAvatar = ({ name }) => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    canvas.width = 200;
    canvas.height = 200;

    const drawAvatar = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      ctx.beginPath();
      ctx.arc(100, 100, 80, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(0, 255, 255, 0.2)";
      ctx.fill();
      ctx.strokeStyle = "#FF00FF";
      ctx.lineWidth = 4;
      ctx.shadowBlur = 10; // Reduced from 20
      ctx.shadowColor = "#FF00FF";
      ctx.stroke();

      const initials = name
        .split(" ")
        .map((word) => word[0])
        .join("")
        .toUpperCase()
        .slice(0, 2);
      ctx.font = "bold 60px Orbitron";
      ctx.fillStyle = "#00FFFF";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(initials, 100, 100);
    };

    drawAvatar();

    const glitch = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.translate(Math.random() * 4 - 2, Math.random() * 4 - 2);
      drawAvatar();
      ctx.resetTransform();
    };

    const interval = setInterval(glitch, 2000); // Changed to 2000ms

    return () => clearInterval(interval);
  }, [name]);

  return (
    <motion.div
      className="fixed bottom-10 right-10 w-48 h-48 rounded-full bg-black/50 border-2 border-neon-pink shadow-[0_0_15px_rgba(255,0,255,0.6)]"
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
    >
      <canvas ref={canvasRef} className="w-full h-full" />
    </motion.div>
  );
};

export default NeonAvatar;
