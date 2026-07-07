import Link from "next/link";
import Image from "next/image";
import { FileText, ArrowRight, Menu } from "lucide-react";

export default function Navbar() {
  return (
    <nav className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          
          {/* Logo - Aproximado e com preto suavizado */}
          <Link href="/" className="flex-shrink-0 flex items-center gap-1">
            {/* Ícone grande */}
            <Image 
              src="/images/logo.png" 
              alt="Logo Imperunica" 
              width={64} 
              height={64} 
              className="w-16 h-16 object-contain" 
            />
            
            {/* Texto empilhado */}
            <div className="flex flex-col justify-center leading-none">
              <span className="text-[10px] text-gray-500 font-bold tracking-[0.2em] uppercase mb-0.5">
                Desde 2009
              </span>
              <span className="text-2xl font-black text-gray-900 tracking-tight uppercase leading-none">
                Imperunica
              </span>
              <span className="text-[9px] text-gray-500 font-bold tracking-[0.15em] uppercase mt-0.5 whitespace-nowrap">
                Engenharia em Proteção de Coberturas
              </span>
            </div>
          </Link>

          {/* Links Desktop - Metidos os caminhos reais */}
          <div className="hidden md:flex items-center space-x-8 text-sm font-medium text-gray-800">
            <Link href="/sobre" className="hover:text-primary transition">SOBRE NÓS</Link>
            <Link href="/servicos" className="hover:text-primary transition">SERVIÇOS</Link>
            <Link href="/obras" className="hover:text-primary transition">OBRAS</Link>
            <Link href="/contactos" className="hover:text-primary transition">CONTACTOS</Link>
          </div>

          {/* CTA Desktop - Metido o caminho real */}
          <div className="hidden md:flex items-center">
            <Link href="/contactos" className="bg-primary hover:bg-primary-dark text-white text-xs font-bold px-6 py-3 rounded shadow-lg flex items-center gap-2 uppercase tracking-wider transition-all transform hover:-translate-y-0.5">
              <FileText size={16} /> Pedir Orçamento <ArrowRight size={16} className="ml-1" />
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex md:hidden">
            <button className="text-gray-600 hover:text-primary focus:outline-none text-2xl">
              <Menu size={24} />
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}