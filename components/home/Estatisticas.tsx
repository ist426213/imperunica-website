import { Briefcase, CheckSquare, Users, MapPin } from "lucide-react";

export default function Estatisticas() {
  return (
    <div className="bg-primary py-10 md:py-12 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8 text-center">
          <div className="flex flex-col items-center space-y-1 md:space-y-2">
            <div className="text-2xl md:text-4xl mb-1 md:mb-2 bg-white/20 p-2 md:p-3 rounded-full">
              <Briefcase size={24} className="md:w-8 md:h-8" />
            </div>
            <span className="text-xl md:text-3xl font-bold">+15</span>
            <span className="text-[10px] md:text-sm opacity-90 leading-tight">ANOS DE EXPERIÊNCIA</span>
          </div>
          <div className="flex flex-col items-center space-y-1 md:space-y-2">
            <div className="text-2xl md:text-4xl mb-1 md:mb-2 bg-white/20 p-2 md:p-3 rounded-full">
              <CheckSquare size={24} className="md:w-8 md:h-8" />
            </div>
            <span className="text-xl md:text-3xl font-bold">+190</span>
            <span className="text-[10px] md:text-sm opacity-90 leading-tight">OBRAS CONCLUÍDAS</span>
          </div>
          <div className="flex flex-col items-center space-y-1 md:space-y-2">
            <div className="text-2xl md:text-4xl mb-1 md:mb-2 bg-white/20 p-2 md:p-3 rounded-full">
              <Users size={24} className="md:w-8 md:h-8" />
            </div>
            <span className="text-xl md:text-3xl font-bold">+180</span>
            <span className="text-[10px] md:text-sm opacity-90 leading-tight">CLIENTES SATISFEITOS</span>
          </div>
          <div className="flex flex-col items-center space-y-1 md:space-y-2">
            <div className="text-2xl md:text-4xl mb-1 md:mb-2 bg-white/20 p-2 md:p-3 rounded-full">
              <MapPin size={24} className="md:w-8 md:h-8" />
            </div>
            <span className="text-[10px] md:text-sm opacity-90 uppercase font-semibold leading-tight">Atuação em todo</span>
            <span className="text-[10px] md:text-sm opacity-90 font-bold leading-tight">O TERRITÓRIO NACIONAL</span>
          </div>
        </div>
      </div>
    </div>
  );
}