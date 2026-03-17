export default function EscalaHounsfield() {
  const tissues = [
    { name: "Aire", val: -1000, pos: "0%" },
    { name: "Grasa", val: -100, pos: "20%" },
    { name: "Agua", val: 0, pos: "30%" },
    { name: "S. Gris", val: 40, pos: "40%" },
    { name: "Sangre", val: 70, pos: "50%" },
    { name: "Hueso", val: 1000, pos: "90%" }
  ];

  return (
    <section className="py-16 mb-24">
      <h2 className="text-3xl font-bold mb-4 text-slate-900">
        Niveles de densidad y ventanas 
      </h2>
      <p className="text-slate-600 mb-12 max-w-2xl">
        La atenuación se cuantifica en Unidades Hounsfield (UH). Mediante el ajuste de "Ventanas" (Nivel y Amplitud), enfocamos el contraste en tejidos específicos.
      </p>

      {/* Barra interactiva (Visual) */}
      <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200 mb-12">
        <h3 className="text-sm font-bold uppercase tracking-widest text-slate-400 mb-8">Escala Hounsfield (UH)</h3>
        <div className="relative h-4 bg-gradient-to-r from-black via-slate-400 to-white rounded-full mb-12">
          {tissues.map((t, i) => (
            <div key={i} className="absolute top-0 flex flex-col items-center -translate-x-1/2" style={{ left: t.pos }}>
              <div className="h-4 w-1 bg-blue-600"></div>
              <div className="mt-2 text-center">
                <p className="text-xs font-bold text-slate-900">{t.name}</p>
                <p className="text-[10px] text-slate-500 font-mono">{t.val > 0 ? `+${t.val}` : t.val}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Ventanas */}
      <div className="grid grid-cols-3 gap-4">
        {['Mediastínica (Tejidos)', 'Pulmonar (Aire)', 'Ósea (Hueso)'].map((ventana, i) => (
          <div key={i} className="text-center">
            <div className="bg-slate-200 aspect-square rounded-xl mb-3 overflow-hidden">
               <img src={`/images/ventanas_tac.png`} alt={`Ventana ${ventana}`} className="w-full h-full object-cover" />
            </div>
            <p className="font-bold text-sm text-slate-700">{ventana}</p>
          </div>
        ))}
      </div>
    </section>
  );
}