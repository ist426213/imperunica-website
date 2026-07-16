"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ShieldCheck, Users, Award, Gauge, ArrowRight } from "lucide-react";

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

export default function SobrePage() {
  return (
    <main>
      {/* Hero Interno com imagem local */}
      <FadeIn>
        <div className="relative h-[400px] w-full overflow-hidden">
          <Image
            src="/images/sobre/hero-sobre.png"
            alt="Sobre a Imperunica"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-black/80" />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10 text-center">
              <h4 className="text-primary font-semibold tracking-[0.2em] text-xs uppercase mb-4">
                Sobre Nós
              </h4>
              <h1 className="text-4xl md:text-5xl font-bold text-white tracking-tight">
                Proteção, Durabilidade e Excelência
              </h1>
              <p className="text-gray-300 max-w-2xl mx-auto mt-4 text-lg leading-relaxed">
                Conheça a história da IMPERUNICA e o nosso compromisso com a máxima qualidade em impermeabilização.
              </p>
            </div>
          </div>
        </div>
      </FadeIn>

      {/* Primeira Sessão: Quem Somos com copy melhorado */}
      <FadeIn delay={0.1}>
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div className="relative h-80 lg:h-[450px] rounded-2xl overflow-hidden shadow-xl">
              <Image 
                src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&q=80&w=800&h=600" 
                alt="Pintura e manutenção de edifício"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
            <div className="space-y-5">
              <h4 className="text-primary font-semibold text-sm uppercase tracking-wider">Sobre a Imperunica</h4>
              <h2 className="text-3xl font-bold text-foreground">
                Especialistas em impermeabilização, reabilitação e pintura de edifícios desde 2009.
              </h2>
              <p className="text-muted leading-relaxed">
                Na <b>IMPERUNICA</b>, acreditamos que proteger um edifício vai além da técnica – é preservar memórias, garantir segurança e valorizar o património. Há mais de 15 anos que nos dedicamos à impermeabilização, reabilitação e pintura de edifícios, combinando <b>saber fazer</b> com <b>inovação</b> e <b>rigor</b>.
              </p>
              <p className="text-muted leading-relaxed">
                Cada projeto é uma nova história. Por isso, analisamos cada caso de forma personalizada, propondo soluções à medida que aliam durabilidade, estética e eficiência. A nossa equipa, formada por especialistas certificados, atua com total transparência e compromisso, desde o diagnóstico até à entrega final. Seja para condomínios, empresas ou particulares, a IMPERUNICA é a escolha de quem exige <b>qualidade e confiança</b> em cada detalhe.
              </p>
            </div>
          </div>
        </section>
      </FadeIn>

      {/* Segunda Sessão: Profissionalismo e Tecnologia */}
      <FadeIn delay={0.15}>
        <section className="py-20 bg-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div className="space-y-5 order-2 lg:order-1">
              <h4 className="text-primary font-semibold text-sm uppercase tracking-wider">Excelência e Profissionalismo</h4>
              <h2 className="text-3xl font-bold text-foreground">
                Impermeabilização com profissionais qualificados e tecnologia de ponta.
              </h2>
              <p className="text-muted leading-relaxed">
                Cada serviço que realizamos é pensado para prolongar a vida útil do seu imóvel, garantindo segurança, economia e conformidade com as normas técnicas. Desenvolvemos soluções eficazes para qualquer tipo de projeto, desde residências a grandes edifícios comerciais e industriais.
              </p>
              <p className="text-muted leading-relaxed">
                Contamos com impermeabilizadores certificados e especialistas em coberturas, telhados e fachadas. Investimos regularmente em formação para aplicar as técnicas mais inovadoras do setor, proporcionando resultados superiores e duradouros.
              </p>
            </div>
            <div className="relative h-80 lg:h-[450px] rounded-2xl overflow-hidden shadow-xl order-1 lg:order-2">
              <Image 
                src="https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf" 
                alt="Substituição e manutenção de telhado"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </div>
        </section>
      </FadeIn>

      {/* Terceira Sessão: Garantia e Confiança */}
      <FadeIn delay={0.2}>
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <div className="max-w-3xl mx-auto space-y-6">
              <h4 className="text-primary font-semibold text-sm uppercase tracking-wider">Garantia e Confiança</h4>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground">
                Diagnóstico preciso e soluções sob medida
              </h2>
              <p className="text-muted leading-relaxed text-lg">
                Antes de qualquer intervenção, realizamos uma <span className="font-semibold text-foreground">avaliação detalhada da estrutura</span> para oferecer um diagnóstico preciso e soluções sob medida. O nosso compromisso é entregar um serviço impecável, garantindo a sua satisfação e a máxima proteção do seu imóvel.
              </p>
            </div>
          </div>
        </section>
      </FadeIn>

      {/* Quarta Sessão: Porque escolher a IMPERUNICA? (Lista com 5 itens) */}
      <FadeIn delay={0.25}>
        <section className="pb-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto text-center mb-12">
              <h4 className="text-primary font-semibold text-sm uppercase tracking-wider mb-2">Diferenciais</h4>
              <h2 className="text-3xl font-bold text-foreground">Porque escolher a IMPERUNICA?</h2>
              <p className="text-muted mt-2">Razões que fazem da IMPERUNICA a parceira ideal para o seu projeto.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
              {[
                "Mais de 15 anos de experiência.",
                "Equipa técnica especializada.",
                "Materiais certificados e de elevada qualidade.",
                "Soluções personalizadas para cada obra.",
                "Garantia nos serviços executados."
              ].map((item, index) => (
                <div key={index} className="bg-background p-6 rounded-2xl border border-gray-100 hover:shadow-lg transition-all duration-300 flex flex-col items-center text-center group">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mb-3 group-hover:bg-primary group-hover:text-white transition-colors">
                    <span className="text-primary group-hover:text-white font-bold text-lg">0{index + 1}</span>
                  </div>
                  <p className="text-foreground text-sm font-medium leading-relaxed">{item}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </FadeIn>

      {/* Call to Action Final */}
      <section className="py-12 bg-primary">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h3 className="text-white text-xl font-semibold">
            Pronto para começar?
          </h3>
          <Link
            href="/contactos"
            className="inline-block mt-4 bg-white text-primary hover:bg-gray-100 font-semibold px-8 py-3 rounded-full shadow-md transition-all hover:scale-105 text-sm uppercase"
          >
            Pedir Orçamento
          </Link>
        </div>
      </section>
    </main>
  );
}