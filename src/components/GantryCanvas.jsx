"use client";
import { useEffect, useRef } from "react";

export default function GantryCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    let animationFrame;
    let angle = 0;

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };

    resize();
    window.addEventListener("resize", resize);

    const draw = () => {
      const w = canvas.width;
      const h = canvas.height;

      ctx.clearRect(0, 0, w, h);

      const cx = w / 2;
      const cy = h / 2;
      const radius = Math.min(w, h) / 3;

      // Fondo sutil
      ctx.fillStyle = "rgba(0,0,0,0.2)";
      ctx.fillRect(0, 0, w, h);

      // Anillo externo
      ctx.beginPath();
      ctx.arc(cx, cy, radius, 0, Math.PI * 2);
      ctx.lineWidth = 20;
      ctx.strokeStyle = "rgba(59,130,246,0.3)";
      ctx.stroke();

      // Anillo interno
      ctx.beginPath();
      ctx.arc(cx, cy, radius * 0.7, 0, Math.PI * 2);
      ctx.lineWidth = 10;
      ctx.strokeStyle = "rgba(59,130,246,0.6)";
      ctx.stroke();

      // Haz de escaneo (línea giratoria)
      const beamLength = radius * 1.1;
      const x = cx + Math.cos(angle) * beamLength;
      const y = cy + Math.sin(angle) * beamLength;

      const gradient = ctx.createLinearGradient(cx, cy, x, y);
      gradient.addColorStop(0, "rgba(59,130,246,0)");
      gradient.addColorStop(1, "rgba(59,130,246,0.8)");

      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(x, y);
      ctx.lineWidth = 4;
      ctx.strokeStyle = gradient;
      ctx.stroke();

      angle += 0.02;

      animationFrame = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      cancelAnimationFrame(animationFrame);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <div className="w-full h-[400px] relative">
      <canvas ref={canvasRef} className="w-full h-full" />
    </div>
  );
}