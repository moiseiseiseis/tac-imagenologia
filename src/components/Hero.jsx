import { FileDown } from 'lucide-react';
import GantryCanvas from './GantryCanvas';

export default function Hero() {
  return (
    <header className="bg-gradient-to-br from-black via-slate-900 to-blue-950 text-white py-32 px-6 sm:px-12 border-b-[8px] border-blue-600 relative overflow-hidden">
      
      {/* 🔵 Fondo animado (Gantry) */}
      <div className="absolute inset-0 z-0 opacity-40">
        <GantryCanvas />
      </div>

      {/* 🔵 Glow adicional (mejora estética) */}
      <div className="absolute top-[-50%] right-[-10%] w-[800px] h-[800px] border-[40px] border-blue-900/40 rounded-full blur-2xl opacity-50 pointer-events-none"></div>

      {/* 🔵 Contenido */}
      <div className="max-w-5xl mx-auto relative z-10">
        <h2 className="text-blue-400 font-bold tracking-[0.2em] uppercase mb-4 text-sm">
          Imagenología Médica
        </h2>

        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tighter mb-8 max-w-4xl leading-tight drop-shadow-[0_0_20px_rgba(59,130,246,0.4)]">
          Factores Físicos y Técnicos de la TAC
        </h1>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-slate-400/80 mb-12 border-t border-slate-800 pt-8 mt-8">
          <div>
            <p className="text-xs uppercase tracking-widest text-slate-500 mb-1">Alumno</p>
            <p className="text-lg text-white font-medium">Moisés Alberto García</p>
          </div>
          <div>
            <p className="text-xs uppercase tracking-widest text-slate-500 mb-1">Profesor</p>
            <p className="text-lg text-white font-medium">Marco Antonio Rico Enciso</p>
          </div>
          <div>
            <p className="text-xs uppercase tracking-widest text-slate-500 mb-1">Universidad</p>
            <p className="text-lg text-white font-medium">
              Centro Universitario de Tlajomulco
            </p>
          </div>
        </div>

        <a 
          href="/docs/reporte.pdf" 
          download
          className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white px-8 py-4 rounded-full font-bold transition-all duration-300 hover:scale-105 active:scale-95 shadow-lg shadow-blue-900/50 hover:shadow-blue-500/50"
        >
          <FileDown size={20} />
          Descargar Reporte (PDF)
        </a>
      </div>

    </header>
  );
}