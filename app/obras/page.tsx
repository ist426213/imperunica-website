"use client";

import { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { MapPin } from "lucide-react";
import CtaBanner from "@/components/home/CtaBanner";
import { getProjects, Project } from "@/services/project";

// Componente de animação de entrada (igual ao da home)
function FadeIn({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
}

const CATEGORIAS = ["Todos", "Residencial", "Comercial", "Industrial", "Institucional"];

export default function ObrasPage() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [categoriaSelecionada, setCategoriaSelecionada] = useState("Todos");

  useEffect(() => {
    getProjects()
      .then((data) => {
        setProjects(data);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Erro ao carregar projetos:", error);
        setLoading(false);
      });
  }, []);

  const obrasFiltradas = useMemo(() => {
    if (categoriaSelecionada === "Todos") return projects;
    return projects.filter((proj) => proj.category === categoriaSelecionada);
  }, [categoriaSelecionada, projects]);

  if (loading) {
    return (
      <main>
        <section className="bg-hero h-[400px] relative flex items-center">
          <div className="absolute inset-0 bg-black/70"></div>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10 text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-white">Carregando obras...</h1>
          </div>
        </section>
      </main>
    );
  }

  return (
    <main>
      {/* Hero Interno */}
      <FadeIn>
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
      </FadeIn>

      {/* Grid de Obras */}
      <section className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Filtros */}
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {CATEGORIAS.map((cat, idx) => (
              <FadeIn key={cat} delay={idx * 0.05}>
                <button 
                  onClick={() => setCategoriaSelecionada(cat)}
                  className={`px-6 py-2.5 rounded-full text-sm font-medium transition-all duration-300 cursor-pointer ${
                    cat === categoriaSelecionada 
                    ? 'bg-primary text-white shadow-md shadow-primary/25' 
                    : 'bg-white text-gray-600 hover:bg-gray-100 border border-gray-200'
                  }`}
                >
                  {cat}
                </button>
              </FadeIn>
            ))}
          </div>

          {/* Grid de Projetos */}
          {obrasFiltradas.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {obrasFiltradas.map((obra, idx) => (
                <FadeIn key={obra.slug} delay={idx * 0.05}>
                  <Link 
                    href={`/obras/${obra.slug}`}
                    className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 block"
                  >
                    <div className="relative h-64 w-full overflow-hidden">
                      <Image 
                        src={obra.cover_image} 
                        alt={obra.title} 
                        fill 
                        className="object-cover group-hover:scale-110 transition-transform duration-700" 
                      />
                      <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-primary uppercase tracking-wide shadow-sm">
                        {obra.category}
                      </div>
                    </div>
                    <div className="p-6">
                      <h3 className="text-lg font-bold text-gray-900 mb-1">{obra.title}</h3>
                      <div className="flex items-center gap-1.5 text-muted text-sm">
                        <MapPin size={14} className="text-primary" />
                        <span>{obra.location}</span>
                      </div>
                    </div>
                  </Link>
                </FadeIn>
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
    </main>
  );
}