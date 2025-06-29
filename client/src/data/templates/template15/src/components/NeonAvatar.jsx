import { useEffect, useRef } from "react";
import { motion } from "framer-motion";

const NeonAvatar = ({ name }) => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    // Set smaller canvas size for mobile
    const isMobile = window.innerWidth < 640;
    canvas.width = isMobile ? 120 : 160;
    canvas.height = isMobile ? 120 : 160;

    const drawAvatar = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const radius = isMobile ? 50 : 70;
      ctx.beginPath();
      ctx.arc(canvas.width / 2, canvas.height / 2, radius, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(0, 255, 255, 0.2)";
      ctx.fill();
      ctx.strokeStyle = "#FF00FF";
      ctx.lineWidth = 3;
      ctx.shadowBlur = 8;
      ctx.shadowColor = "#FF00FF";
      ctx.stroke();

      const initials = name
        .split(" ")
        .map((word) => word[0])
        .join("")
        .toUpperCase()
        .slice(0, 2);
      ctx.font = `bold ${isMobile ? 36 : 48}px Orbitron`;
      ctx.fillStyle = "#00FFFF";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(initials, canvas.width / 2, canvas.height / 2);
    };

    drawAvatar();

    const glitch = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.translate(Math.random() * 3 - 1.5, Math.random() * 3 - 1.5);
      drawAvatar();
      ctx.resetTransform();
    };

    const interval = setInterval(glitch, 2000);

    return () => clearInterval(interval);
  }, [name]);

  return (
    <motion.div
      className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 w-28 h-28 sm:w-36 sm:h-36 rounded-full bg-black/50 border-2 z-100 border-neon-pink shadow-[0_0_10px_rgba(255,0,255,0.5)]"
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
    >
      <canvas ref={canvasRef} className="w-full h-full" />
    </motion.div>
  );
};

export default NeonAvatar;
