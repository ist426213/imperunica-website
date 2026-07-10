"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { FileText, ArrowRight, Menu, X } from "lucide-react";

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);
  const closeMenu = () => setIsMenuOpen(false);

  return (
    <nav className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 md:h-20">
          
          {/* Logo - Tamanho ajustado */}
          <Link href="/" className="flex-shrink-0 flex items-center" onClick={closeMenu}>
            <Image 
              src="/images/logo_07_bg.png" 
              alt="Imperunica" 
              width={180} 
              height={80} 
              className="h-16 md:h-auto w-auto object-contain" 
              priority
            />
          </Link>

          {/* Links Desktop - Texto menor */}
          <div className="hidden md:flex items-center space-x-8 text-sm font-medium text-gray-800">
            <Link href="/sobre" className="hover:text-primary transition duration-200 relative group">
              SOBRE NÓS
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full" />
            </Link>
            <Link href="/servicos" className="hover:text-primary transition duration-200 relative group">
              SERVIÇOS
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full" />
            </Link>
            <Link href="/obras" className="hover:text-primary transition duration-200 relative group">
              OBRAS
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full" />
            </Link>
            <Link href="/contactos" className="hover:text-primary transition duration-200 relative group">
              CONTACTOS
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full" />
            </Link>
          </div>

          {/* CTA Desktop - Botão redondo moderno */}
          <div className="hidden md:flex items-center">
            <Link 
              href="/contactos" 
              className="group relative bg-primary hover:bg-primary-dark text-white text-xs font-bold px-6 py-2.5 rounded-full shadow-lg flex items-center gap-2 uppercase tracking-wider transition-all duration-300 hover:scale-105 hover:shadow-xl"
            >
              <FileText size={14} /> 
              <span>Pedir Orçamento</span>
              <ArrowRight size={14} className="transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex md:hidden">
            <button 
              onClick={toggleMenu}
              className="text-gray-600 hover:text-primary focus:outline-none text-2xl p-2"
              aria-label="Menu"
            >
              {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Menu Mobile */}
      <div 
        className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out ${
          isMenuOpen ? "max-h-[500px] opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="bg-white border-t border-gray-100 px-4 py-4 space-y-3 shadow-lg">
          <Link 
            href="/sobre" 
            className="block text-sm font-medium text-gray-800 hover:text-primary transition py-2"
            onClick={closeMenu}
          >
            SOBRE NÓS
          </Link>
          <Link 
            href="/servicos" 
            className="block text-sm font-medium text-gray-800 hover:text-primary transition py-2"
            onClick={closeMenu}
          >
            SERVIÇOS
          </Link>
          <Link 
            href="/obras" 
            className="block text-sm font-medium text-gray-800 hover:text-primary transition py-2"
            onClick={closeMenu}
          >
            OBRAS
          </Link>
          <Link 
            href="/contactos" 
            className="block text-sm font-medium text-gray-800 hover:text-primary transition py-2"
            onClick={closeMenu}
          >
            CONTACTOS
          </Link>
          <div className="pt-2">
            <Link 
              href="/contactos" 
              className="w-full bg-primary hover:bg-primary-dark text-white text-xs font-bold px-6 py-3 rounded-full shadow-lg flex items-center justify-center gap-2 uppercase tracking-wider transition-all hover:scale-105"
              onClick={closeMenu}
            >
              <FileText size={14} /> Pedir Orçamento <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}