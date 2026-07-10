import Link from "next/link";
import Image from "next/image";
import { FileText, ArrowRight, Menu } from "lucide-react";

export default function Navbar() {
  return (
    <nav className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-24">
          
          {/* Logo - apenas a imagem (logo_03) */}
          <Link href="/" className="flex-shrink-0 flex items-center">
            <Image 
              src="/images/logo_05.png" 
              alt="Imperunica" 
              width={130} 
              height={100} 
              className="w-auto object-contain transition-transform duration-300 hover:scale-105" 
              priority
            />
          </Link>

          {/* Links Desktop - mantidos */}
          <div className="hidden md:flex items-center space-x-8 text-m font-medium text-gray-800">
            <Link href="/sobre" className="hover:text-primary transition">SOBRE NÓS</Link>
            <Link href="/servicos" className="hover:text-primary transition">SERVIÇOS</Link>
            <Link href="/obras" className="hover:text-primary transition">OBRAS</Link>
            <Link href="/contactos" className="hover:text-primary transition">CONTACTOS</Link>
          </div>

          {/* CTA Desktop - mantido */}
          <div className="hidden md:flex items-center">
            <Link href="/contactos" className="bg-primary hover:bg-primary-dark text-white text-xs font-bold px-6 py-3 rounded shadow-lg flex items-center gap-2 uppercase tracking-wider transition-all transform hover:-translate-y-0.5">
              <FileText size={16} /> Pedir Orçamento <ArrowRight size={16} className="ml-1" />
            </Link>
          </div>

          {/* Mobile Menu Button - mantido */}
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