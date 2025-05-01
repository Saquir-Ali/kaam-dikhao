import { useEffect, useRef } from "react";
import { useMediaQuery } from "react-responsive";

const ParticleBackground = () => {
  const canvasRef = useRef(null);
  const isMobile = useMediaQuery({ maxWidth: 768 });

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    let particles = [];
    let lastFrameTime = 0;
    const fps = 30;
    const frameInterval = 1000 / fps;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const particleCount = isMobile ? 20 : 50;
    const maxConnectionDistance = isMobile ? 80 : 100;
    const enableConnections = !isMobile;

    class Particle {
      constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * (isMobile ? 2 : 3) + 1;
        this.speedX =
          Math.random() * (isMobile ? 0.8 : 1) - (isMobile ? 0.4 : 0.5);
        this.speedY =
          Math.random() * (isMobile ? 0.8 : 1) - (isMobile ? 0.4 : 0.5);
        this.color = `rgba(100, 220, 255, ${
          Math.random() * (isMobile ? 0.3 : 0.5)
        })`;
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
        ctx.fill();

        if (enableConnections) {
          for (let i = 0; i < particles.length; i++) {
            const dx = this.x - particles[i].x;
            const dy = this.y - particles[i].y;
            const distance = Math.sqrt(dx * dx + dy * dy);

            if (distance < maxConnectionDistance) {
              ctx.strokeStyle = `rgba(100, 220, 255, ${
                1 - distance / maxConnectionDistance
              })`;
              ctx.lineWidth = 0.5;
              ctx.beginPath();
              ctx.moveTo(this.x, this.y);
              ctx.lineTo(particles[i].x, particles[i].y);
              ctx.stroke();
            }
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
        requestAnimationFrame(animate);
        return;
      }
      lastFrameTime = currentTime;

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      for (let i = 0; i < particles.length; i++) {
        particles[i].update();
        particles[i].draw();
      }

      requestAnimationFrame(animate);
    }

    init();
    requestAnimationFrame(animate);

    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      init();
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, [isMobile]);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 w-full h-full pointer-events-none opacity-20"
    />
  );
};

export default ParticleBackground;
