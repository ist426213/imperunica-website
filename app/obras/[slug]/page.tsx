"use client";

import { useState } from "react";
import { notFound, useParams } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, MapPin, Layers, ArrowRight } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { getObraBySlug } from "@/data/obras";

// Componente de Carrossel
function ImageCarousel({ images }: { images: string[] }) {
  const [current, setCurrent] = useState(0);

  const prev = () => setCurrent((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  const next = () => setCurrent((prev) => (prev === images.length - 1 ? 0 : prev + 1));

  return (
    <div className="relative w-full h-[400px] md:h-[500px] lg:h-[600px] rounded-2xl overflow-hidden group">
      {/* Imagem atual */}
      <div className="relative w-full h-full transition-opacity duration-500">
        <Image
          src={images[current]}
          alt="Galeria da obra"
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw" // Adicionado para corrigir aviso
          className="object-cover"
        />
      </div>

      {/* Botões de navegação */}
      <button
        onClick={prev}
        className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white p-2 rounded-full shadow-md transition-colors text-gray-800 hover:text-primary"
      >
        <ArrowLeft size={24} />
      </button>
      <button
        onClick={next}
        className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white p-2 rounded-full shadow-md transition-colors text-gray-800 hover:text-primary"
      >
        <ArrowRight size={24} />
      </button>

      {/* Indicadores (pontos) */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
        {images.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrent(index)}
            className={`w-2.5 h-2.5 rounded-full transition-colors ${
              index === current ? "bg-primary" : "bg-white/60"
            }`}
          />
        ))}
      </div>
    </div>
  );
}

export default function ObraDetalhePage() {
  // 1. Acessa os parâmetros usando o hook useParams()
  const params = useParams();
  const slug = params.slug as string;

  // 2. Busca a obra usando o slug
  const obra = getObraBySlug(slug);

  // 3. Se não encontrar, retorna 404
  if (!obra) {
    notFound();
  }

  return (
    <main>
      <Navbar />
      
      {/* Hero Interno simplificado com título e volta */}
      <section className="bg-hero h-[300px] relative flex items-center">
        <div className="absolute inset-0 bg-black/60"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
          <Link
            href="/obras"
            className="inline-flex items-center gap-2 text-white/80 hover:text-white transition-colors mb-4 text-sm"
          >
            <ArrowLeft size={16} /> Voltar para obras
          </Link>
          <h1 className="text-4xl md:text-5xl font-bold text-white tracking-tight">
            {obra.titulo}
          </h1>
          <div className="flex items-center gap-4 mt-2 text-gray-300 text-sm">
            <span className="flex items-center gap-1">
              <MapPin size={16} className="text-primary" /> {obra.local}
            </span>
            <span className="flex items-center gap-1">
              <Layers size={16} className="text-primary" /> {obra.categoria}
            </span>
          </div>
        </div>
      </section>

      {/* Conteúdo Principal */}
      <section className="py-16 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Grid de duas colunas (imagem e info) */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            
            {/* Esquerda: Carrossel */}
            <div>
              <ImageCarousel images={obra.imagens} />
            </div>

            {/* Direita: Informações e detalhes */}
            <div className="space-y-6">
              <div>
                <h2 className="text-2xl font-bold text-foreground mb-3">Sobre o projeto</h2>
                <p className="text-muted leading-relaxed">{obra.descricao}</p>
              </div>

              <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 space-y-4">
                <h3 className="font-bold text-lg text-foreground border-b border-gray-100 pb-3">
                  Detalhes Técnicos
                </h3>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="text-muted block">Área</span>
                    <span className="font-semibold text-foreground">{obra.detalhes.area}</span>
                  </div>
                  <div>
                    <span className="text-muted block">Prazo</span>
                    <span className="font-semibold text-foreground">{obra.detalhes.prazo}</span>
                  </div>
                  <div className="col-span-2">
                    <span className="text-muted block">Tecnologia</span>
                    <span className="font-semibold text-foreground">{obra.detalhes.tecnologia}</span>
                  </div>
                  <div className="col-span-2">
                    <span className="text-muted block">Materiais utilizados</span>
                    <ul className="list-disc list-inside text-foreground font-medium mt-1">
                      {obra.detalhes.materiais.map((mat, idx) => (
                        <li key={idx} className="text-sm">{mat}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              <div className="flex gap-4 pt-2">
                <Link
                  href="/contactos"
                  className="bg-primary hover:bg-primary-dark text-white font-medium px-6 py-3 rounded-full flex items-center gap-2 transition-colors shadow-md shadow-primary/20"
                >
                  Solicitar orçamento <ArrowRight size={16} />
                </Link>
                <Link
                  href="/obras"
                  className="border border-gray-300 hover:border-primary text-gray-700 hover:text-primary px-6 py-3 rounded-full transition-colors"
                >
                  Ver mais obras
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}