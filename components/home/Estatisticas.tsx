"use client";

import { useEffect, useRef, useState } from "react";
import { Briefcase, CheckSquare, Users, MapPin, TrendingUp, Award } from "lucide-react";

export default function Estatisticas() {
  const [counters, setCounters] = useState({
    years: 0,
    projects: 0,
    clients: 0,
  });
  
  const sectionRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  // Animar contadores quando a secção ficar visível
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isVisible) return;

    const animateCounter = (
      target: number,
      setter: React.Dispatch<React.SetStateAction<number>>,
      duration: number = 2000
    ) => {
      const steps = 60;
      const increment = target / steps;
      const stepDuration = duration / steps;
      let current = 0;

      const interval = setInterval(() => {
        current += increment;
        if (current >= target) {
          setter(target);
          clearInterval(interval);
        } else {
          setter(Math.round(current));
        }
      }, stepDuration);

      return interval;
    };

    const intervals = [
      animateCounter(15, (v) => setCounters((prev) => ({ ...prev, years: v }))),
      animateCounter(1000, (v) => setCounters((prev) => ({ ...prev, projects: v }))),
      animateCounter(1000, (v) => setCounters((prev) => ({ ...prev, clients: v }))),
    ];

    return () => intervals.forEach((i) => clearInterval(i));
  }, [isVisible]);

  const stats = [
    {
      id: 1,
      icon: Briefcase,
      value: counters.years,
      suffix: "+",
      label: "ANOS DE EXPERIÊNCIA",
      description: "Especialização e confiança",
      delay: 0,
    },
    {
      id: 2,
      icon: CheckSquare,
      value: counters.projects,
      suffix: "+",
      label: "OBRAS CONCLUÍDAS",
      description: "Projetos de sucesso",
      delay: 0.1,
    },
    {
      id: 3,
      icon: Users,
      value: counters.clients,
      suffix: "+",
      label: "CLIENTES SATISFEITOS",
      description: "Confiança e qualidade",
      delay: 0.2,
    },
    {
      id: 4,
      icon: MapPin,
      value: "TODO O",
      suffix: "PAÍS",
      label: "ATUAÇÃO NACIONAL",
      description: "Presença em todo o território",
      delay: 0.3,
      isSpecial: true,
    },
  ];

  return (
    <section ref={sectionRef} className="relative py-12 md:py-16 overflow-hidden">
      {/* Background com gradiente premium */}
      <div className="absolute inset-0" style={{
        background: "linear-gradient(135deg, #0f172a 0%, #1e293b 50%, #0f172a 100%)",
      }} />
      
      {/* Efeitos decorativos */}
      <div className="absolute inset-0 opacity-10" style={{
        backgroundImage: `
          radial-gradient(circle at 20% 50%, rgba(220, 38, 38, 0.3) 0%, transparent 50%),
          radial-gradient(circle at 80% 50%, rgba(220, 38, 38, 0.2) 0%, transparent 50%)
        `,
      }} />
      
      {/* Grid sutil */}
      <div className="absolute inset-0 opacity-5" style={{
        backgroundImage: `
          linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px),
          linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)
        `,
        backgroundSize: '60px 60px',
      }} />

      {/* Linha decorativa superior */}
      <div className="absolute top-0 left-0 right-0 h-[2px]" style={{
        background: "linear-gradient(90deg, transparent, rgba(220, 38, 38, 0.4) 20%, rgba(220, 38, 38, 0.6) 50%, rgba(220, 38, 38, 0.4) 80%, transparent)",
      }} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Título da secção */}
        <div className="text-center mb-8 md:mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-4" style={{
            background: "rgba(220, 38, 38, 0.1)",
            border: "1px solid rgba(220, 38, 38, 0.15)",
          }}>
            <TrendingUp size={14} className="text-primary" />
            <span className="text-[10px] font-bold tracking-widest uppercase" style={{ color: "#dc2626" }}>
              Números que comprovam
            </span>
          </div>
          
          <h2 className="text-2xl md:text-3xl font-bold text-white">
            Confiança que se{" "}
            <span className="relative">
              <span className="relative z-10" style={{ color: "#dc2626" }}>conta</span>
              <span className="absolute -bottom-1 left-0 right-0 h-1.5 rounded-full" style={{
                background: "rgba(220, 38, 38, 0.2)",
              }} />
            </span>
          </h2>
          <p className="text-sm text-gray-400 mt-2 max-w-md mx-auto">
            Resultados que falam por si e clientes que confiam no nosso trabalho
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            const isSpecial = stat.isSpecial || false;
            
            return (
              <div
                key={stat.id}
                className="group relative rounded-2xl p-6 md:p-8 text-center transition-all duration-500 hover:scale-105"
                style={{
                  background: "rgba(255,255,255,0.03)",
                  backdropFilter: "blur(10px)",
                  border: "1px solid rgba(255,255,255,0.06)",
                  boxShadow: "0 4px 20px rgba(0,0,0,0.2)",
                }}
              >
                {/* Efeito de hover */}
                <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" style={{
                  background: "radial-gradient(circle at center, rgba(220, 38, 38, 0.1) 0%, transparent 70%)",
                }} />

                {/* Ícone */}
                <div className="relative z-10 inline-flex items-center justify-center w-14 h-14 md:w-16 md:h-16 rounded-2xl mb-4 transition-all duration-300 group-hover:scale-110 group-hover:shadow-xl" style={{
                  background: "linear-gradient(135deg, rgba(220, 38, 38, 0.15), rgba(220, 38, 38, 0.05))",
                  border: "1px solid rgba(220, 38, 38, 0.1)",
                }}>
                  <Icon size={28} className="md:w-8 md:h-8 text-primary" />
                </div>

                {/* Valor */}
                <div className="relative z-10">
                  {isSpecial ? (
                    <div className="text-xl md:text-2xl font-bold text-white leading-tight">
                      TODO O <span className="block text-primary">PAÍS</span>
                    </div>
                  ) : (
                    <>
                      <span className="text-3xl md:text-4xl font-bold text-white">
                        {stat.value}
                      </span>
                      <span className="text-2xl md:text-3xl font-bold text-primary ml-0.5">
                        {stat.suffix}
                      </span>
                    </>
                  )}
                </div>

                {/* Label */}
                <div className="relative z-10 mt-2">
                  <span className="text-[10px] md:text-xs font-bold tracking-widest uppercase text-gray-300 block">
                    {stat.label}
                  </span>
                  <span className="text-[8px] md:text-[10px] text-gray-500 mt-1 block">
                    {stat.description}
                  </span>
                </div>

                {/* Linha decorativa no hover */}
                <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-0.5 bg-primary transition-all duration-500 group-hover:w-3/4" />
              </div>
            );
          })}
        </div>

        {/* Selo de qualidade */}
        <div className="flex justify-center mt-8 md:mt-12">
          <div className="flex items-center gap-4 px-6 py-3 rounded-full" style={{
            background: "rgba(255,255,255,0.03)",
            border: "1px solid rgba(255,255,255,0.06)",
            backdropFilter: "blur(10px)",
          }}>
            <Award size={20} className="text-primary" />
            <span className="text-[10px] md:text-xs font-medium text-gray-400">
              Certificações de Qualidade • ISO 9001 • Segurança no Trabalho
            </span>
          </div>
        </div>
      </div>

      {/* Linha decorativa inferior */}
      <div className="absolute bottom-0 left-0 right-0 h-[2px]" style={{
        background: "linear-gradient(90deg, transparent, rgba(220, 38, 38, 0.4) 20%, rgba(220, 38, 38, 0.6) 50%, rgba(220, 38, 38, 0.4) 80%, transparent)",
      }} />
    </section>
  );
}