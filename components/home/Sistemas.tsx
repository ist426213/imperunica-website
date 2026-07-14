"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getHomeServices, Service } from "@/services/service";
import { getIcon } from "@/lib/iconMaps";

export default function Sistemas() {
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getHomeServices()
      .then((data) => {
        setServices(data);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Erro ao carregar serviços:", error);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-muted">Carregando serviços...</p>
        </div>
      </section>
    );
  }

  if (services.length === 0) {
    return null; // ou mensagem de "Sem serviços disponíveis"
  }


  console.log(services[0].image)

  return (
    <section className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h4 className="text-primary font-semibold text-sm uppercase tracking-wider mb-2">
          Os Nossos Sistemas
        </h4>
        <h2 className="text-3xl font-bold text-foreground mb-12">
          Soluções para cada necessidade
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((item) => (
            <Link
              key={item.id}
              href={`/servicos?servico=${item.slug}`}
              className="group relative overflow-hidden rounded-xl bg-white shadow-md hover:shadow-xl transition-all duration-300 block"
            >
              <div className="h-48 relative">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                <div className="absolute bottom-3 left-4 text-white flex items-center gap-2 bg-primary/80 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-semibold">
                  {item.icon && (
                    <span className="bg-white text-primary p-1 rounded-full">
                      {getIcon(item.icon)}
                    </span>
                  )}
                  {item.title}
                </div>
              </div>
              <div className="p-5 text-left">
                <p className="text-sm text-muted leading-relaxed">{item.description}</p>
                <span className="mt-4 inline-flex items-center text-primary font-semibold text-sm hover:text-primary-dark transition-colors">
                  SAIBA MAIS <ArrowRight size={14} className="ml-2" />
                </span>
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-10">
          <Link
            href="/servicos"
            className="inline-block border border-primary text-primary hover:bg-primary hover:text-white font-semibold px-8 py-3 rounded uppercase text-sm transition-all"
          >
            Ver Todos Os Sistemas <ArrowRight size={16} className="ml-2 inline" />
          </Link>
        </div>
      </div>
    </section>
  );
}