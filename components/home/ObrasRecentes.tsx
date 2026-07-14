"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { getHomeProjects, Project } from "@/services/project";

export default function ObrasRecentes() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getHomeProjects()
      .then((data) => {
        setProjects(data);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Erro ao carregar projetos:", error);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-muted">Carregando obras...</p>
        </div>
      </section>
    );
  }

  if (projects.length === 0) {
    return null; // ou uma mensagem "Nenhuma obra disponível"
  }

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12">
          <div>
            <h4 className="text-primary font-semibold text-sm uppercase tracking-wider mb-2">
              Obras Recentes
            </h4>
            <h2 className="text-3xl font-bold text-foreground">
              Projetos que falam por nós
            </h2>
          </div>
          <Link
            href="/obras"
            className="mt-4 md:mt-0 border border-primary text-primary hover:bg-primary hover:text-white font-semibold px-6 py-2 rounded uppercase text-xs transition-all flex items-center gap-2"
          >
            Ver Todas As Obras <ArrowRight size={14} />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {projects.map((item) => (
            <Link
              key={item.slug}
              href={`/obras/${item.slug}`}
              className="group relative overflow-hidden rounded-xl shadow-sm hover:shadow-xl transition-all duration-300 cursor-pointer"
            >
              <div className="h-64 relative">
                <Image
                  src={item.cover_image}
                  alt={item.title}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/80 to-transparent p-6 pt-12">
                <h3 className="text-white text-xl font-semibold">{item.title}</h3>
                <p className="text-gray-300 text-sm">{item.location}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}