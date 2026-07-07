import { Briefcase, CheckSquare, Users, MapPin } from "lucide-react";

export default function Estatisticas() {
  return (
    <div className="bg-primary py-12 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div className="flex flex-col items-center">
            <div className="text-4xl mb-2 bg-white/20 p-3 rounded-full"><Briefcase size={32} /></div>
            <span className="text-3xl font-bold">+20</span>
            <span className="text-sm opacity-90">ANOS DE EXPERIÊNCIA</span>
          </div>
          <div className="flex flex-col items-center">
            <div className="text-4xl mb-2 bg-white/20 p-3 rounded-full"><CheckSquare size={32} /></div>
            <span className="text-3xl font-bold">+1000</span>
            <span className="text-sm opacity-90">OBRAS CONCLUÍDAS</span>
          </div>
          <div className="flex flex-col items-center">
            <div className="text-4xl mb-2 bg-white/20 p-3 rounded-full"><Users size={32} /></div>
            <span className="text-3xl font-bold">+500</span>
            <span className="text-sm opacity-90">CLIENTES SATISFEITOS</span>
          </div>
          <div className="flex flex-col items-center">
            <div className="text-4xl mb-2 bg-white/20 p-3 rounded-full"><MapPin size={32} /></div>
            <span className="text-sm opacity-90 uppercase font-semibold">Atuação em todo</span>
            <span className="text-sm opacity-90 font-bold">O TERRITÓRIO NACIONAL</span>
          </div>
        </div>
      </div>
    </div>
  );
}