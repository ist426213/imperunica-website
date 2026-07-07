import Link from "next/link";
import { FileText, ArrowRight } from "lucide-react";

export default function CtaBanner() {
  return (
    <div className="bg-primary py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-4 text-white">
          <div className="bg-white/20 p-3 rounded-full">
            <FileText size={32} className="text-white" />
          </div>
          <div>
            <h3 className="text-2xl font-bold">Tem um projeto em mente?</h3>
            <p className="text-sm text-red-100">Conte-nos sobre a sua obra e receba um orçamento personalizado.</p>
          </div>
        </div>
        {/* Link atualizado para a página de Contactos */}
        <Link 
          href="/contactos" 
          className="bg-white text-primary hover:bg-gray-100 font-bold px-8 py-3 rounded shadow-lg flex items-center gap-2 uppercase text-sm transition-all transform hover:-translate-y-0.5"
        >
          Pedir Orçamento <ArrowRight size={16} />
        </Link>
      </div>
    </div>
  );
}