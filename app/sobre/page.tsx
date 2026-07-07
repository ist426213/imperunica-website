import Link from "next/link";
import Image from "next/image";
import { ShieldCheck, Users, Award, Gauge, ArrowRight } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export default function SobrePage() {
  return (
    <main>
      <Navbar />
      
      {/* Hero Interno */}
      <section className="bg-hero h-[400px] relative flex items-center">
        <div className="absolute inset-0 bg-black/70"></div>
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
      </section>

      {/* Primeira Sessão: Quem Somos */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div className="relative h-80 lg:h-[450px] rounded-2xl overflow-hidden shadow-xl">
            {/* Imagem referente a: pintura-de-edificio */}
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
              Soluções personalizadas e de alto desempenho para proteger coberturas e estruturas.
            </h2>
            <p className="text-muted leading-relaxed">
              <span className="text-primary font-bold">Desde 2009</span>, a IMPERUNICA é referência em impermeabilização e isolamento em Portugal, oferecendo soluções personalizadas e de alto desempenho para proteger coberturas e estruturas contra infiltrações, humidade e desgaste.
            </p>
            <p className="text-muted leading-relaxed">
              Com uma equipa de especialistas altamente qualificados, estamos em constante atualização para aplicar as mais avançadas tecnologias e materiais do mercado, garantindo máxima qualidade e durabilidade para cada projeto.
            </p>
          </div>
        </div>
      </section>

      {/* Segunda Sessão: Profissionalismo e Tecnologia */}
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
            {/* Imagem referente a: substituicao-de-telhado */}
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

      {/* Terceira Sessão: Garantia e Confiança */}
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

      {/* Quarta Sessão: Diferenciais / Cards */}
      <section className="pb-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Card 1 */}
            <div className="bg-background p-6 rounded-2xl border border-gray-100 hover:shadow-lg transition-all duration-300 flex flex-col items-center text-center group">
              <div className="w-14 h-14 bg-primary/10 rounded-full flex items-center justify-center mb-4 group-hover:bg-primary group-hover:text-white transition-colors">
                <Award size={24} className="text-primary group-hover:text-white transition-colors" />
              </div>
              <h3 className="font-bold text-foreground text-lg mb-2">Experiência Comprovada</h3>
              <p className="text-muted text-sm leading-relaxed">Mais de 15 anos de atuação no mercado, com centenas de obras concluídas com sucesso.</p>
            </div>

            {/* Card 2 */}
            <div className="bg-background p-6 rounded-2xl border border-gray-100 hover:shadow-lg transition-all duration-300 flex flex-col items-center text-center group">
              <div className="w-14 h-14 bg-primary/10 rounded-full flex items-center justify-center mb-4 group-hover:bg-primary group-hover:text-white transition-colors">
                <Users size={24} className="text-primary group-hover:text-white transition-colors" />
              </div>
              <h3 className="font-bold text-foreground text-lg mb-2">Soluções Personalizadas</h3>
              <p className="text-muted text-sm leading-relaxed">Estudamos cada projeto de forma única, para entregar a melhor solução técnica para a sua necessidade.</p>
            </div>

            {/* Card 3 */}
            <div className="bg-background p-6 rounded-2xl border border-gray-100 hover:shadow-lg transition-all duration-300 flex flex-col items-center text-center group">
              <div className="w-14 h-14 bg-primary/10 rounded-full flex items-center justify-center mb-4 group-hover:bg-primary group-hover:text-white transition-colors">
                <Gauge size={24} className="text-primary group-hover:text-white transition-colors" />
              </div>
              <h3 className="font-bold text-foreground text-lg mb-2">Tecnologia de Última Geração</h3>
              <p className="text-muted text-sm leading-relaxed">Utilizamos os materiais mais avançados do mercado para garantir durabilidade e eficiência.</p>
            </div>

            {/* Card 4 */}
            <div className="bg-background p-6 rounded-2xl border border-gray-100 hover:shadow-lg transition-all duration-300 flex flex-col items-center text-center group">
              <div className="w-14 h-14 bg-primary/10 rounded-full flex items-center justify-center mb-4 group-hover:bg-primary group-hover:text-white transition-colors">
                <ShieldCheck size={24} className="text-primary group-hover:text-white transition-colors" />
              </div>
              <h3 className="font-bold text-foreground text-lg mb-2">Garantia de Qualidade</h3>
              <p className="text-muted text-sm leading-relaxed">Compromisso com a excelência, oferecendo garantia total dos serviços prestados.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action Final */}
      <section className="py-16 bg-primary text-white">
        <div className="max-w-4xl mx-auto px-4 text-center space-y-6">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight">
            Proteja o seu património com quem entende do assunto.
          </h2>
          <p className="text-red-100 max-w-2xl mx-auto text-lg leading-relaxed">
            Conte com a experiência da IMPERUNICA para garantir a segurança, durabilidade e valorização do seu imóvel.
          </p>
          <div className="flex flex-wrap justify-center gap-4 pt-4">
            <Link 
              href="/contactos" 
              className="bg-white text-primary hover:bg-gray-100 font-bold px-8 py-3.5 rounded-full shadow-xl shadow-black/20 flex items-center gap-2 transition-all hover:scale-105 uppercase text-sm"
            >
              Solicitar Orçamento <ArrowRight size={16} />
            </Link>
            <Link 
              href="/servicos" 
              className="border-2 border-white text-white hover:bg-white/10 font-semibold px-8 py-3.5 rounded-full flex items-center gap-2 transition-all uppercase text-sm"
            >
              Conhecer Serviços
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}