"use client";

import Link from "next/link";
import Image from "next/image";
import { MapPin } from "lucide-react";
import { useState, useMemo } from "react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import CtaBanner from "@/components/home/CtaBanner";
import { obras, categorias } from "@/data/obras"; // vamos exportar categorias também

export default function ObrasPage() {
  const [categoriaSelecionada, setCategoriaSelecionada] = useState("Todos");

  const obrasFiltradas = useMemo(() => {
    if (categoriaSelecionada === "Todos") return obras;
    return obras.filter((obra) => obra.categoria === categoriaSelecionada);
  }, [categoriaSelecionada]);

  return (
    <main>
      <Navbar />
      
      {/* Hero Interno */}
      <section className="bg-hero h-[400px] relative flex items-center">
        <div className="absolute inset-0 bg-black/70"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10 text-center">
          <h4 className="text-primary font-semibold tracking-[0.2em] text-xs uppercase mb-4">
            Nosso Portfólio
          </h4>
          <h1 className="text-4xl md:text-5xl font-bold text-white tracking-tight">
            Obras Realizadas
          </h1>
          <p className="text-gray-300 max-w-2xl mx-auto mt-4 text-lg leading-relaxed">
            Conheça alguns dos projetos que já entregamos. Cada obra reflete o nosso compromisso 
            com qualidade, durabilidade e a satisfação dos nossos clientes.
          </p>
        </div>
      </section>

      {/* Grid de Obras */}
      <section className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Filtros */}
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {categorias.map((cat) => (
              <button 
                key={cat}
                onClick={() => setCategoriaSelecionada(cat)}
                className={`px-6 py-2.5 rounded-full text-sm font-medium transition-all duration-300 cursor-pointer ${
                  cat === categoriaSelecionada 
                  ? 'bg-primary text-white shadow-md shadow-primary/25' 
                  : 'bg-white text-gray-600 hover:bg-gray-100 border border-gray-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Grid de Projetos */}
          {obrasFiltradas.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {obrasFiltradas.map((obra) => (
                <Link 
                  key={obra.slug} 
                  href={`/obras/${obra.slug}`}
                  className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
                >
                  <div className="relative h-64 w-full overflow-hidden">
                    <Image 
                      src={obra.capa} 
                      alt={obra.titulo} 
                      fill 
                      className="object-cover group-hover:scale-110 transition-transform duration-700" 
                    />
                    <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-primary uppercase tracking-wide shadow-sm">
                      {obra.categoria}
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="text-lg font-bold text-gray-900 mb-1">{obra.titulo}</h3>
                    <div className="flex items-center gap-1.5 text-muted text-sm">
                      <MapPin size={14} className="text-primary" />
                      <span>{obra.local}</span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <div className="text-center py-10">
              <p className="text-muted text-lg">Nenhuma obra encontrada nesta categoria.</p>
            </div>
          )}
        </div>
      </section>

      <CtaBanner />
      <Footer />
    </main>
  );
}