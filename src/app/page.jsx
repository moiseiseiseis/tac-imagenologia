import Hero from '../components/Hero';
import FundamentosFisicos from '../components/FundamentosFisicos';
import GantryViewer from '../components/GantryViewer';
import EvolucionTac from '../components/EvolucionTac';
import FactoresTecnicos from '../components/FactoresTecnicos';
import Reconstruccion from '../components/Reconstruccion';
import EscalaHounsfield from '../components/EscalaHounsfield';

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-50 selection:bg-blue-200 selection:text-blue-900">
      <Hero />
      
      <div className="max-w-5xl mx-auto px-6 sm:px-12">
        <FundamentosFisicos />
        <GantryViewer />
        <EvolucionTac />
        <FactoresTecnicos />
        <Reconstruccion />
        <EscalaHounsfield />
      </div>
      
      <footer className="bg-black text-slate-500 py-8 text-center text-sm border-t border-slate-900">
        <p>Centro Universitario de Tlajomulco • Imagenología Médica</p>
      </footer>
    </main>
  );
}
