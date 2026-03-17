import { Layers, Activity } from 'lucide-react';

import ComparisonSlider from "./ComparisonSlider";
import ViewerToggle from "./ViewerToggle";
import IterativeSimulation from "./IterativeSimulation";

export default function Reconstruccion() {
  return (
    <section className="py-20 relative">

      {/* Glow sutil */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-transparent to-transparent pointer-events-none"></div>

      <div className="relative z-10">

        {/* Header */}
        <div className="flex items-center gap-4 mb-12">
          <div className="p-3 bg-blue-100 rounded-xl text-blue-600 shadow-md">
            <Layers className="w-7 h-7" />
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 tracking-tight">
            Algoritmos de reconstrucción
          </h2>
        </div>

        {/* Comparativa */}
        <div className="grid md:grid-cols-2 gap-10 mb-16">

          {/* FBP */}
          <div className="group p-8 bg-white border border-slate-200 rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
            <h3 className="font-bold text-xl mb-3 text-slate-900">
              Retroproyección Filtrada (FBP)
            </h3>

            <p className="text-slate-600 text-sm leading-relaxed mb-6">
              Método clásico basado en la aplicación de filtros matemáticos a las proyecciones.
              Destaca por su rapidez computacional, aunque es sensible al ruido.
            </p>

            {/* etiqueta */}
            <span className="text-xs px-3 py-1 rounded-full bg-slate-100 text-slate-600">
              ⚡ Alta velocidad
            </span>
          </div>

          {/* IR */}
          <div className="group p-8 bg-gradient-to-br from-blue-50 to-blue-100 border border-blue-200 rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 relative overflow-hidden">
            
            {/* Glow hover */}
            <div className="absolute inset-0 bg-blue-500/10 opacity-0 group-hover:opacity-100 transition duration-500 blur-2xl"></div>

            <div className="relative z-10 flex justify-between items-start mb-3">
              <h3 className="font-bold text-xl text-blue-900">
                Reconstrucción Iterativa (IR)
              </h3>
              <Activity className="text-blue-500 w-5 h-5" />
            </div>

            <p className="relative z-10 text-blue-800 text-sm leading-relaxed mb-6">
              Método moderno basado en ciclos iterativos que refinan la imagen progresivamente,
              reduciendo el ruido y permitiendo disminuir significativamente la dosis de radiación.
            </p>

            {/* badge */}
            <span className="relative z-10 text-xs px-3 py-1 rounded-full bg-blue-200 text-blue-900 font-medium">
              🧠 Estándar actual
            </span>
          </div>
        </div>

        {/* Visualizaciones */}
        <div className="grid md:grid-cols-2 gap-10">

          {/* MIP */}
          <div className="group relative overflow-hidden rounded-3xl bg-black aspect-video flex items-end p-8 shadow-xl">
            
            <img
              src="/images/mip_angio.jpeg"
              alt="MIP"
              className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:scale-110 group-hover:opacity-80 transition-all duration-700"
            />

            {/* overlay gradiente */}
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent"></div>

            <div className="relative z-10">
              <h3 className="text-xl font-bold text-white mb-2">
                Proyección máxima de intensidad (MIP)
              </h3>
              <p className="text-slate-300 text-sm leading-relaxed">
                Resalta el vóxel de mayor intensidad en cada rayo proyectado,
                ideal para visualizar estructuras vasculares en AngioTAC.
              </p>
            </div>
          </div>

          {/* MPR */}
          <div className="group relative overflow-hidden rounded-3xl bg-black aspect-video flex items-end p-8 shadow-xl">
            
            <img
              src="/images/mpr_planos.jpg"
              alt="MPR"
              className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:scale-110 group-hover:opacity-80 transition-all duration-700"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent"></div>

            <div className="relative z-10">
              <h3 className="text-xl font-bold text-white mb-2">
                Reconstrucción multiplanar (MPR)
              </h3>
              <p className="text-slate-300 text-sm leading-relaxed">
                Permite generar cortes en distintos planos (sagital, coronal),
                facilitando la interpretación anatómica tridimensional.
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>

    
  );
}

<div className="mt-20 space-y-20">
  <ComparisonSlider />
  <ViewerToggle />
  <IterativeSimulation />
</div>