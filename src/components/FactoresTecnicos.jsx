export default function FactoresTecnicos() {
  return (
    <section className="py-16">
      <h2 className="text-3xl font-bold mb-8 text-slate-900">Factores y Parámetros Técnicos</h2>
      
      <div className="grid md:grid-cols-2 gap-8">
        {/* Pitch y Resolución */}
        <div className="space-y-8">
          <div className="bg-white p-8 rounded-2xl shadow-sm border-l-4 border-blue-600">
            <h3 className="text-xl font-bold mb-2">Resolución Espacial [cite: 8]</h3>
            <p className="text-slate-600 mb-4">Capacidad de distinguir dos objetos pequeños muy juntos. Se mide en pares de líneas por centímetro (pl/cm).</p>
            
            <h3 className="text-xl font-bold mt-6 mb-2">Pitch (Factor de desplazamiento) [cite: 9]</h3>
            <p className="text-slate-600 text-sm">Relación entre avance de mesa y colimación del haz:</p>
            <div className="mt-4 grid grid-cols-3 gap-2 text-center text-xs">
              <div className="bg-slate-100 p-2 rounded"><strong>P {'<'} 1</strong><br/>Superposición</div>
              <div className="bg-slate-100 p-2 rounded"><strong>P = 1</strong><br/>Contiguo</div>
              <div className="bg-slate-100 p-2 rounded"><strong>P {'>'} 1</strong><br/>Separación</div>
            </div>
          </div>
        </div>

        {/* Colimación y Detectores */}
        <div className="bg-slate-50 p-8 rounded-2xl border border-slate-200">
          <h3 className="text-xl font-bold mb-2">Colimación de la sección [cite: 10]</h3>
          <p className="text-slate-600 mb-6 pb-6 border-b border-slate-200">
            Pre-paciente (define perfil de dosis) y Post-paciente (reduce radiación dispersa).
          </p>

          <h3 className="text-xl font-bold mb-2">Diseño adaptativo del detector [cite: 11]</h3>
          <p className="text-slate-600 mb-4 text-sm">
            En la tomografía multidetector (MDCT), la matriz no es uniforme. Los detectores centrales son finos (ej. 0.5mm) y los periféricos son anchos, permitiendo combinar grosores de corte sin penalizar la dosis.
          </p>
          {/* Representación visual abstracta de los detectores */}
          <div className="flex justify-center gap-1 h-8 mt-4">
            {[4, 2, 1, 0.5, 0.5, 1, 2, 4].map((w, i) => (
              <div key={i} className="bg-blue-600 rounded-sm" style={{ width: `${w * 10}px` }}></div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}