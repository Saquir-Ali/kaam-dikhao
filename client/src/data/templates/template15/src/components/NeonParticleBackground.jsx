import { useEffect, useRef } from "react";
import { useMediaQuery } from "react-responsive";

const NeonParticleBackground = () => {
  const canvasRef = useRef(null);
  const isMobile = useMediaQuery({ maxWidth: 768 });

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    let particles = [];
    let lastFrameTime = 0;
    const fps = isMobile ? 30 : 60;
    const frameInterval = 1000 / fps;
    let animationFrameId;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const particleCount = isMobile ? 20 : 50;
    const maxConnectionDistance = isMobile ? 100 : 150;
    const colors = ["#FF00FF", "#00FFFF", "#FFFF00", "#FF69B4", "#00FF00"];

    class Particle {
      constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * (isMobile ? 3 : 5) + 2;
        this.speedX =
          Math.random() * (isMobile ? 1.5 : 2) - (isMobile ? 0.75 : 1);
        this.speedY =
          Math.random() * (isMobile ? 1.5 : 2) - (isMobile ? 0.75 : 1);
        this.color = colors[Math.floor(Math.random() * colors.length)];
      }

      update() {
        this.x += this.speedX;
        this.y += this.speedY;

        if (this.x < 0 || this.x > canvas.width) this.speedX *= -1;
        if (this.y < 0 || this.y > canvas.height) this.speedY *= -1;
      }

      draw() {
        ctx.fillStyle = this.color;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.shadowBlur = 15;
        ctx.shadowColor = this.color;
        ctx.fill();

        // Limit connections to reduce O(n²) complexity
        for (let i = 0; i < particles.length; i++) {
          if (i === particles.indexOf(this)) continue;
          const dx = this.x - particles[i].x;
          const dy = this.y - particles[i].y;
          const distance = Math.sqrt(dx * dx + dy * dy);

          if (distance < maxConnectionDistance) {
            ctx.strokeStyle = `rgba(${parseInt(
              this.color.slice(1, 3),
              16
            )},${parseInt(this.color.slice(3, 5), 16)},${parseInt(
              this.color.slice(5, 7),
              16
            )},${1 - distance / maxConnectionDistance})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(this.x, this.y);
            ctx.lineTo(particles[i].x, particles[i].y);
            ctx.stroke();
          }
        }
      }
    }

    function init() {
      particles = [];
      for (let i = 0; i < particleCount; i++) {
        particles.push(new Particle());
      }
    }

    function animate(currentTime) {
      if (currentTime - lastFrameTime < frameInterval) {
        animationFrameId = requestAnimationFrame(animate);
        return;
      }
      lastFrameTime = currentTime;

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      for (let i = 0; i < particles.length; i++) {
        particles[i].update();
        particles[i].draw();
      }

      animationFrameId = requestAnimationFrame(animate);
    }

    init();
    animationFrameId = requestAnimationFrame(animate);

    let resizeTimeout;
    const handleResize = () => {
      clearTimeout(resizeTimeout);
      resizeTimeout = setTimeout(() => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
        init();
      }, 200);
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, [isMobile]);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 w-full h-full pointer-events-none opacity-20"
    />
  );
};

export default NeonParticleBackground;
