"use client";
import { useState } from "react";

export default function ViewerToggle() {
  const [mode, setMode] = useState("MIP");

  return (
    <div className="max-w-3xl mx-auto">

      {/* Botones */}
      <div className="flex gap-2 mb-4">
        {["MIP", "MPR"].map((m) => (
          <button
            key={m}
            onClick={() => setMode(m)}
            className={`px-4 py-2 rounded-full text-sm font-medium transition ${
              mode === m
                ? "bg-blue-600 text-white"
                : "bg-slate-200 text-slate-700"
            }`}
          >
            {m}
          </button>
        ))}
      </div>

      {/* Viewer */}
      <div className="relative aspect-video rounded-2xl overflow-hidden bg-black">
        <img
          src={
            mode === "MIP"
              ? "/images/mip_angio.jpeg"
              : "/images/mpr_planos.jpg"
          }
          className="w-full h-full object-cover transition-opacity duration-500"
        />

        {/* Overlay tipo PACS */}
        <div className="absolute top-2 left-2 text-xs text-green-400 font-mono">
          MODE: {mode}
        </div>
      </div>
    </div>
  );
}