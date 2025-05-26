import { useEffect, useRef } from "react";

const ParticleRing8 = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const particles = [];
    const particleCount = 100;
    const radius = Math.min(canvas.width, canvas.height) * 0.3;

    class Particle {
      constructor() {
        this.angle = Math.random() * Math.PI * 2;
        this.distance = radius + (Math.random() * 50 - 25);
        this.size = Math.random() * 3 + 1;
        this.speed = Math.random() * 0.02 + 0.01;
        this.color = `hsl(${Math.random() * 60 + 180}, 100%, 50%)`;
      }

      update() {
        this.angle += this.speed;
        this.x = canvas.width / 2 + Math.cos(this.angle) * this.distance;
        this.y = canvas.height / 2 + Math.sin(this.angle) * this.distance;
      }

      draw() {
        ctx.fillStyle = this.color;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    for (let i = 0; i < particleCount; i++) {
      particles.push(new Particle());
    }

    const animate = () => {
      ctx.fillStyle = "rgba(0, 0, 0, 0.05)";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      particles.forEach((p) => {
        p.update();
        p.draw();
      });

      requestAnimationFrame(animate);
    };

    animate();

    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolutetop-0 left-0 w-full h-full inset-0 pointer-events-none z-0"
    />
  );
};

export default ParticleRing8;
