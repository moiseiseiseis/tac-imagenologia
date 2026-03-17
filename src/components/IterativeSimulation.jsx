"use client";
import { useEffect, useState } from "react";

export default function IterativeSimulation() {
  const [step, setStep] = useState(0);

  const images = [
    "/images/iter_0.jpg",
    "/images/iter_1.jpg",
    "/images/iter_2.jpg",
    "/images/iter_3.jpg",
    "/images/iter_4.jpg",
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setStep((prev) => (prev + 1) % images.length);
    }, 800);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="max-w-3xl mx-auto text-center">
      
      <div className="relative aspect-video rounded-2xl overflow-hidden bg-black mb-4">
        <img
          src={images[step]}
          className="w-full h-full object-cover transition-opacity duration-500"
        />

        {/* Overlay técnico */}
        <div className="absolute bottom-2 left-2 text-xs text-green-400 font-mono">
          Iteración: {step}
        </div>
      </div>

      {/* Barra progreso */}
      <div className="w-full bg-slate-200 h-2 rounded-full overflow-hidden">
        <div
          className="h-full bg-blue-600 transition-all duration-500"
          style={{ width: `${(step / (images.length - 1)) * 100}%` }}
        />
      </div>

    </div>
  );
}