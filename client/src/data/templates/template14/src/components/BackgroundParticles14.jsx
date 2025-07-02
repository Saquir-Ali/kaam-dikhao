import { useEffect, useRef } from "react";

const BackgroundParticles14 = () => {
  const canvasRef = useRef();

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    const setCanvasSize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    setCanvasSize();

    const particleCount = Math.min(Math.floor(window.innerWidth / 20), 50); // Reduced particle count
    const particles = [];

    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        radius: Math.random() * 2 + 1, // Slightly larger particles for visibility
        speedX: (Math.random() - 0.5) * 0.3, // Slower movement
        speedY: (Math.random() - 0.5) * 0.3,
        hue: Math.random() * 360, // HSL for vibrant colors
        opacity: Math.random() * 0.3 + 0.1, // Softer opacity
      });
    }

    const connectParticles = () => {
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const distance = Math.sqrt(dx * dx + dy * dy);

          if (distance < 100) {
            // Reduced connection distance
            ctx.strokeStyle = `hsla(${particles[i].hue}, 70%, 60%, ${
              0.8 - distance / 100
            })`;
            ctx.lineWidth = 0.3; // Thinner lines
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.stroke();
          }
        }
      }
    };

    let lastTime = 0;
    const fps = 30; // Lower frame rate for performance
    const interval = 1000 / fps;

    const animate = (timestamp) => {
      if (timestamp - lastTime >= interval) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        particles.forEach((p) => {
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
          ctx.fillStyle = `hsla(${p.hue}, 70%, 60%, ${p.opacity})`;
          ctx.fill();

          p.x += p.speedX;
          p.y += p.speedY;

          // Bounce off edges
          if (p.x < 0 || p.x > canvas.width) p.speedX *= -1;
          if (p.y < 0 || p.y > canvas.height) p.speedY *= -1;

          // Subtle hue shift for dynamic effect
          p.hue = (p.hue + 0.2) % 360;
        });

        connectParticles();
        lastTime = timestamp;
      }

      requestAnimationFrame(animate);
    };

    const animationId = requestAnimationFrame(animate);

    const handleResize = () => {
      setCanvasSize();
      // Update particle positions to stay within new bounds
      particles.forEach((p) => {
        p.x = Math.min(p.x, window.innerWidth);
        p.y = Math.min(p.y, window.innerHeight);
      });
    };

    window.addEventListener("resize", handleResize);

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="mt-10 md:mt-0 fixed top-0 left-0 w-full h-full z-0 pointer-events-none"
      style={{
        background: "linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)",
      }}
    />
  );
};

export default BackgroundParticles14;
