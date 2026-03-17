import { Disc, RadioReceiver, Cpu, Settings } from 'lucide-react';

export default function GantryViewer() {
  const components = [
    { icon: <Disc />, title: "Tubo de Rayos X", desc: "Genera el haz de radiación. Posee ánodos rotatorios para alta disipación térmica." },
    { icon: <RadioReceiver />, title: "Detectores", desc: "Convierten fotones en señales eléctricas (estado sólido)." },
    { icon: <Cpu />, title: "Sistema DAS", desc: "Amplifica y digitaliza la señal analógica de los detectores." },
    { icon: <Settings />, title: "Colimadores", desc: "Restringen el haz para reducir la radiación dispersa." }
  ];

  return (
    <section className="py-16">
      <h2 className="text-3xl font-bold mb-8 text-slate-900">Componentes de la tomografía (Gantry) </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {components.map((item, i) => (
          <div key={i} className="group bg-white p-6 rounded-2xl shadow-sm border border-slate-200 hover:border-blue-600 hover:shadow-lg transition-all cursor-default">
            <div className="text-slate-400 group-hover:text-blue-600 transition-colors mb-4">
              {item.icon}
            </div>
            <h3 className="font-bold text-xl mb-2 text-slate-900">{item.title}</h3>
            <p className="text-slate-600 text-sm leading-relaxed">{item.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}