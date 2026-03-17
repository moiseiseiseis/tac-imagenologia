import { Zap } from 'lucide-react';

export default function FundamentosFisicos() {
  return (
    <section className="py-20 relative">
      
      {/* Glow de fondo sutil */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-transparent to-transparent pointer-events-none"></div>

      <div className="relative z-10">
        
        {/* Header */}
        <div className="flex items-center gap-4 mb-12">
          <div className="p-3 bg-blue-100/80 backdrop-blur rounded-xl text-blue-600 shadow-md">
            <Zap size={28} />
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 tracking-tight">
            Fundamentos físicos de la tomografía
          </h2>
        </div>

        {/* Contenido */}
        <div className="grid md:grid-cols-2 gap-16 items-center">
          
          {/* Texto */}
          <div className="space-y-6">
            <p className="text-lg leading-relaxed text-slate-700">
              El principio físico fundamental de la TAC radica en la{" "}
              <span className="text-blue-600 font-semibold">
                atenuación diferencial de los fotones de rayos X
              </span>{" "}
              al atravesar distintos tejidos biológicos.
            </p>

            <p className="text-lg leading-relaxed text-slate-700">
              A partir de múltiples proyecciones angulares, el sistema reconstruye
              matemáticamente la distribución espacial del{" "}
              <span className="font-semibold text-slate-900">
                coeficiente de atenuación lineal
              </span>{" "}
              en cada vóxel, generando una representación volumétrica precisa.
            </p>

            {/* Mini highlight */}
            <div className="p-4 rounded-xl bg-blue-50 border border-blue-100 text-sm text-blue-700">
              Este proceso permite diferenciar tejidos con pequeñas variaciones de densidad,
              lo que resulta clave para diagnóstico clínico.
            </div>
          </div>

          {/* Tarjeta ecuación */}
          <div className="group bg-slate-900 p-10 rounded-3xl shadow-2xl text-center border border-slate-800 transform transition-all duration-500 hover:-translate-y-3 hover:shadow-blue-900/30 relative overflow-hidden">
            
            {/* Glow animado */}
            <div className="absolute inset-0 bg-blue-500/10 opacity-0 group-hover:opacity-100 transition duration-500 blur-2xl"></div>

            <p className="relative z-10 text-sm text-blue-400 uppercase tracking-widest mb-6">
              Ley de Beer-Lambert
            </p>

            <p className="relative z-10 text-4xl md:text-5xl font-mono text-white italic tracking-wider">
              I = I<sub className="text-2xl">0</sub>e
              <sup className="text-2xl">-&mu;x</sup>
            </p>

            <p className="relative z-10 text-sm text-slate-400 mt-8 border-t border-slate-800 pt-6 leading-relaxed">
              Donde <strong>&mu;</strong> representa el coeficiente de atenuación
              lineal y <strong>x</strong> el espesor del tejido atravesado por el haz.
            </p>

          </div>

        </div>
      </div>
    </section>
  );
}