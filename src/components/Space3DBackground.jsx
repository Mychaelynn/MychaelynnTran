import { useEffect, useRef } from "react";

export default function Space3DBackground() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let animId;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const numStars = 260;
    const stars = Array.from({ length: numStars }, () => ({
      x: (Math.random() - 0.5) * 1400,
      y: (Math.random() - 0.5) * 1400,
      z: Math.random() * 1200 + 1,
      size: Math.random() * 1.6 + 0.6,
    }));

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const cx = canvas.width / 2;
      const cy = canvas.height / 2;
      const fov = 420;

      for (const star of stars) {
        star.z -= 2.2;
        if (star.z <= 1) {
          star.x = (Math.random() - 0.5) * 1400;
          star.y = (Math.random() - 0.5) * 1400;
          star.z = 1200;
        }

        const scale = fov / star.z;
        const sx = cx + star.x * scale;
        const sy = cy + star.y * scale;
        const radius = Math.max(0.4, star.size * scale);
        const alpha = Math.min(1, (1200 - star.z) / 900);

        ctx.fillStyle = `rgba(224, 242, 254, ${alpha})`;
        ctx.beginPath();
        ctx.arc(sx, sy, radius, 0, Math.PI * 2);
        ctx.fill();
      }

      animId = requestAnimationFrame(render);
    };

    render();
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[1]"
    />
  );
}