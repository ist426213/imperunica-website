"use client";

import { Suspense } from "react";
import { useEffect, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import CtaBanner from "@/components/home/CtaBanner";
import { getServices, Service } from "@/services/service";
import { getIcon } from "@/lib/iconMaps";

// =====================================
// COMPONENTE DE ANIMAÇÃO (FadeIn)
// =====================================
function FadeIn({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
}

// =====================================
// SKELETON
// =====================================
function ServiceSkeleton() {
  return (
    <div className="flex flex-col lg:flex-row gap-10 lg:gap-16 items-center animate-pulse">
      <div className="w-full lg:w-1/2 relative h-64 md:h-80 lg:h-[350px] rounded-2xl overflow-hidden bg-gray-200" />
      <div className="w-full lg:w-1/2 space-y-4">
        <div className="h-8 bg-gray-200 rounded w-3/4" />
        <div className="h-4 bg-gray-200 rounded w-full" />
        <div className="h-4 bg-gray-200 rounded w-5/6" />
        <div className="space-y-2 pt-2">
          <div className="h-4 bg-gray-200 rounded w-1/2" />
          <div className="h-4 bg-gray-200 rounded w-1/3" />
          <div className="h-4 bg-gray-200 rounded w-2/3" />
        </div>
      </div>
    </div>
  );
}

// =====================================
// COMPONENTE DE CONTEÚDO (que usa useSearchParams)
// =====================================
function ServicosContent() {
  const searchParams = useSearchParams();
  const servicoSlug = searchParams.get("servico");

  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);
  const sectionRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    getServices()
      .then((data) => {
        setServices(data);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Erro ao carregar serviços:", error);
        setLoading(false);
      });
  }, []);

  useEffect(() => {
    if (!servicoSlug || services.length === 0) return;

    const index = services.findIndex((s) => s.slug === servicoSlug);
    if (index === -1) return;

    const target = sectionRefs.current[index];
    if (target) {
      const yOffset = -80;
      const y = target.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: "smooth" });

      target.classList.add("highlight-service");
      setTimeout(() => {
        target.classList.remove("highlight-service");
      }, 3000);
    }
  }, [servicoSlug, services]);

  return (
    <main>
      {/* Hero Interno com imagem local */}
      <FadeIn>
        <div className="relative h-[400px] w-full overflow-hidden">
          <Image
            src="/images/services/hero2.png"
            alt="Nossos Serviços"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-black/90" />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10 text-center">
              <h4 className="text-primary font-semibold tracking-[0.2em] text-xs uppercase mb-4">
                O que fazemos
              </h4>
              <h1 className="text-4xl md:text-5xl font-bold text-white tracking-tight">
                Nossos Serviços
              </h1>
              <p className="text-gray-300 max-w-2xl mx-auto mt-4 text-lg leading-relaxed">
                Da cobertura às fundações, entregamos soluções completas em
                impermeabilização, com materiais certificados e mão-de-obra
                especializada para garantir a durabilidade da sua obra.
              </p>
            </div>
          </div>
        </div>
      </FadeIn>

      {/* Lista de Serviços */}
      <section className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
          {loading ? (
            <>
              <ServiceSkeleton />
              <ServiceSkeleton />
              <ServiceSkeleton />
            </>
          ) : (
            services.map((servico, idx) => (
              <FadeIn key={servico.id} delay={idx * 0.1}>
                <div
                  ref={(el) => (sectionRefs.current[idx] = el)}
                  className={`flex flex-col ${
                    idx % 2 === 0 ? "lg:flex-row-reverse" : "lg:flex-row"
                  } gap-10 lg:gap-16 items-center transition-all duration-500`}
                >
                  {/* Imagem do serviço */}
                  <div className="w-full lg:w-1/2 relative h-64 md:h-80 lg:h-[350px] rounded-2xl overflow-hidden shadow-xl group">
                    <Image
                      src={servico.image}
                      alt={servico.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-700"
                      sizes="(max-width: 768px) 100vw, 50vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                    <div className="absolute bottom-4 left-4 flex items-center gap-3 text-white">
                      <div className="bg-primary p-3 rounded-full shadow-lg">
                        {servico.icon ? (
                          getIcon(servico.icon)
                        ) : (
                          <span className="text-white text-sm">🔲</span>
                        )}
                      </div>
                      <span className="font-bold text-lg">{servico.title}</span>
                    </div>
                  </div>

                  {/* Conteúdo do serviço */}
                  <div className="w-full lg:w-1/2 space-y-4">
                    <h3 className="text-2xl font-bold text-foreground">
                      {servico.title}
                    </h3>
                    <p className="text-muted leading-relaxed">
                      {servico.full_description || servico.description}
                    </p>
                    <ul className="space-y-2 text-sm text-foreground/80 pt-2">
                      {servico.features && servico.features.map((item: string, i: number) => (
                        <li key={i} className="flex items-center gap-2">
                          <CheckCircle2 size={16} className="text-primary flex-shrink-0" />{" "}
                          {item}
                        </li>
                      ))}
                    </ul>
                    <div className="pt-4">
                      <Link
                        href="/contactos"
                        className="inline-flex items-center gap-2 text-primary font-semibold hover:text-primary-dark transition-colors uppercase text-sm tracking-wide"
                      >
                        Pedir orçamento para este serviço <ArrowRight size={14} />
                      </Link>
                    </div>
                  </div>
                </div>
              </FadeIn>
            ))
          )}
        </div>
      </section>

      <CtaBanner />
    </main>
  );
}

// =====================================
// EXPORTAÇÃO PRINCIPAL COM SUSPENSE
// =====================================
export default function ServicosPage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center">A carregar...</div>}>
      <ServicosContent />
    </Suspense>
  );
}