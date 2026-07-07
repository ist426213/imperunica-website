import { Building2, Droplets, ShieldCheck, Hammer, Wrench, Warehouse } from "lucide-react";

const marcas = [
  { name: "Sika", icon: <Building2 size={32} className="text-gray-700 group-hover:text-primary transition-colors duration-300" /> },
  { name: "Danosa", icon: <Droplets size={32} className="text-gray-700 group-hover:text-primary transition-colors duration-300" /> },
  { name: "Mapei", icon: <ShieldCheck size={32} className="text-gray-700 group-hover:text-primary transition-colors duration-300" /> },
  { name: "Weber", icon: <Hammer size={32} className="text-gray-700 group-hover:text-primary transition-colors duration-300" /> },
  { name: "Fibram", icon: <Wrench size={32} className="text-gray-700 group-hover:text-primary transition-colors duration-300" /> },
  { name: "Soprema", icon: <Warehouse size={32} className="text-gray-700 group-hover:text-primary transition-colors duration-300" /> },
];

export default function MarcasParceiras() {
  return (
    <div className="py-16 bg-white border-y border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h4 className="text-center text-muted text-xs font-bold uppercase tracking-wider mb-10">
          Marcas que trabalhamos
        </h4>
        
        <div className="flex flex-wrap items-center justify-center gap-6 md:gap-8">
          {marcas.map((item, idx) => (
            <div 
              key={idx} 
              className="group flex flex-col items-center justify-center w-28 h-28 md:w-32 md:h-32 rounded-2xl bg-white/80 backdrop-blur-sm border border-gray-100 shadow-sm hover:shadow-xl hover:-translate-y-2 hover:border-primary/30 transition-all duration-300"
            >
              {/* Ícone centralizado */}
              <div className="bg-gray-50 group-hover:bg-primary/10 p-4 rounded-full transition-colors duration-300 mb-2">
                {item.icon}
              </div>
              
              {/* Texto abaixo do ícone */}
              <span className="text-[10px] font-semibold text-gray-400 uppercase tracking-wider group-hover:text-primary transition-colors duration-300">
                {item.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}