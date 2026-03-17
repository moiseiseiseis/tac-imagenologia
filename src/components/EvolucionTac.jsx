export default function EvolucionTac() {
  return (
    <section className="py-16 bg-slate-900 text-white rounded-[3rem] px-8 md:px-16 my-12 shadow-2xl">
      <h2 className="text-3xl font-bold mb-12 text-center">Comparación de tomografía convencional y helicoidal </h2>
      
      <div className="grid md:grid-cols-2 gap-12">
        {/* Convencional */}
        <div className="space-y-6">
          <div className="inline-block px-4 py-1 bg-slate-800 rounded-full text-sm font-bold tracking-widest uppercase text-slate-400">
            Step-and-Shoot
          </div>
          <h3 className="text-2xl font-bold text-blue-400">Adquisición Secuencial</h3>
          <ul className="space-y-4 text-slate-300">
            <li className="flex gap-3"><span className="text-blue-500">→</span> Rotación 360° estacionaria, seguida de avance de la mesa.</li>
            <li className="flex gap-3"><span className="text-blue-500">→</span> Cortes 2D individuales.</li>
            <li className="flex gap-3"><span className="text-blue-500">→</span> Tiempos prolongados, susceptible a movimiento respiratorio.</li>
          </ul>
        </div>

        {/* Helicoidal */}
        <div className="space-y-6 border-l border-slate-800 pl-0 md:pl-12">
          <div className="inline-block px-4 py-1 bg-blue-900/50 rounded-full text-sm font-bold tracking-widest uppercase text-blue-300">
            Slip Rings
          </div>
          <h3 className="text-2xl font-bold text-white">Adquisición Helicoidal</h3>
          <ul className="space-y-4 text-slate-300">
            <li className="flex gap-3"><span className="text-blue-500">→</span> Rotación continua simultánea al desplazamiento de la mesa.</li>
            <li className="flex gap-3"><span className="text-blue-500">→</span> Generación de un volumen continuo 3D.</li>
            <li className="flex gap-3"><span className="text-blue-500">→</span> Escaneo ultrarrápido en una sola apnea.</li>
          </ul>
        </div>
      </div>
    </section>
  );
}