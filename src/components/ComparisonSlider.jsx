"use client";
import { useState } from "react";

export default function ComparisonSlider() {
  const [position, setPosition] = useState(50);

  return (
    <div
      className="relative w-full max-w-3xl mx-auto aspect-video overflow-hidden rounded-2xl cursor-ew-resize select-none"
      onMouseMove={(e) => {
        if (e.buttons !== 1) return;
        const rect = e.currentTarget.getBoundingClientRect();
        const x = e.clientX - rect.left;
        setPosition((x / rect.width) * 100);
      }}
    >
      {/* IR (fondo limpio) */}
      <img
        src="/images/ir_clean.jpg"
        className="absolute inset-0 w-full h-full object-cover"
      />

      {/* FBP (ruidoso) */}
      <img
        src="/images/fbp_noise.jpg"
        className="absolute inset-0 h-full object-cover"
        style={{ width: `${position}%` }}
      />

      {/* Línea divisoria */}
      <div
        className="absolute top-0 bottom-0 w-1 bg-white"
        style={{ left: `${position}%` }}
      />

      {/* Etiquetas */}
      <div className="absolute top-4 left-4 bg-black/60 px-2 py-1 text-xs text-white rounded">
        FBP (ruido)
      </div>
      <div className="absolute top-4 right-4 bg-black/60 px-2 py-1 text-xs text-white rounded">
        IR (limpio)
      </div>
    </div>
  );
}