"use client";

import { useState, useRef } from "react";
import Link from "next/link";
import { ArrowRight, CalendarCheck, CheckCircle2 } from "lucide-react";

export default function Hero() {
  const [isSuccess, setIsSuccess] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  const formRef = useRef<HTMLFormElement>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      formRef.current?.reset();
    }, 1500);
  };

  return (
    <>
      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }
        .animate-float {
          animation: float 6s ease-in-out infinite;
        }
      `}</style>

      <section className="bg-hero h-[650px] lg:h-[750px] relative flex items-center overflow-hidden">
        
        <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/70 to-black/30 z-0"></div>
        <div className="absolute top-0 left-0 right-0 h-[2px] bg-primary/40 z-10"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          
          {/* Left Content */}
          <div className="text-white space-y-6 max-w-lg">
            <div className="flex items-center gap-3">
              <span className="w-8 h-[2px] bg-primary"></span>
              <h4 className="text-primary font-semibold tracking-[0.15em] text-xs uppercase">
                Protegemos o que é essencial
              </h4>
            </div>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-[1.1] tracking-tight text-white">
              Impermeabilizações <br /> 
              <span className="text-primary">com confiança</span>, <br /> 
              soluções que <span className="text-primary">duram</span>.
            </h1>
            
            <p className="text-base text-gray-300 leading-relaxed max-w-md">
              Soluções de impermeabilização inovadoras e eficientes para obras que exigem qualidade, segurança e durabilidade.
            </p>
            
            <div className="flex flex-wrap gap-4 pt-2">
              <Link href="/servicos" className="bg-primary hover:bg-primary-dark text-white font-bold px-8 py-3.5 rounded-full shadow-xl shadow-black/30 hover:scale-[1.02] transition-all duration-300 flex items-center gap-2 uppercase text-sm">
                Ver Serviços <ArrowRight size={16} />
              </Link>
              
              <Link href="/contactos" className="border border-white/40 hover:border-white text-white hover:bg-white/10 font-semibold px-8 py-3.5 rounded-full flex items-center gap-2 uppercase text-sm transition-all duration-300">
                Pedir Orçamento
              </Link>
            </div>
          </div>

          {/* Right Form - De volta ao fundo escuro, apenas o dropdown corrigido */}
          <div className="hidden lg:block">
            <div className="animate-float bg-black/80 backdrop-blur-md border border-white/10 rounded-2xl shadow-2xl shadow-black/60 p-6 md:p-8 text-white">
              
              <div className="flex items-center gap-3 mb-6 border-b border-white/10 pb-4">
                <div className="bg-primary/20 p-2.5 rounded-full">
                  <CalendarCheck className="text-primary text-xl" />
                </div>
                <div>
                  <h5 className="font-bold text-xl leading-tight text-white">Agenda Visita Técnica</h5>
                  <p className="text-sm text-gray-300 mt-0.5 font-medium">Preencha e conheça as melhores soluções.</p>
                </div>
              </div>
              
              <form ref={formRef} onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <input type="text" placeholder="Nome completo" required className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-sm font-medium text-white placeholder-gray-400 focus:outline-none focus:border-primary/80 focus:bg-white/15 transition-all" />
                </div>
                <div>
                  <input type="tel" placeholder="Telefone" required className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-sm font-medium text-white placeholder-gray-400 focus:outline-none focus:border-primary/80 focus:bg-white/15 transition-all" />
                </div>
                <div>
                  <input type="email" placeholder="E-mail" required className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-sm font-medium text-white placeholder-gray-400 focus:outline-none focus:border-primary/80 focus:bg-white/15 transition-all" />
                </div>
                <div>
                  <input type="text" placeholder="Local da obra" className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-sm font-medium text-white placeholder-gray-400 focus:outline-none focus:border-primary/80 focus:bg-white/15 transition-all" />
                </div>
                
                {/* DROPDOWN: Fundo do input escuro, mas opções forçadas para branco */}
                <div>
                  <select 
                    defaultValue="" 
                    className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-sm font-medium text-gray-400 focus:outline-none focus:border-primary/80 focus:bg-white/15 transition-all"
                  >
                    <option value="" disabled className="bg-white text-gray-900">Selecione o tipo de serviço</option>
                    <option value="coberturas" className="bg-white text-gray-900">Coberturas e Terraços</option>
                    <option value="fundacoes" className="bg-white text-gray-900">Fundações e Estruturas</option>
                    <option value="piscinas" className="bg-white text-gray-900">Piscinas e Reservatórios</option>
                    <option value="pisos" className="bg-white text-gray-900">Pisos e Estacionamentos</option>
                    <option value="fachadas" className="bg-white text-gray-900">Fachadas e Paredes</option>
                    <option value="membranas" className="bg-white text-gray-900">Membranas Líquidas</option>
                    <option value="outros" className="bg-white text-gray-900">Outros</option>
                  </select>
                </div>

                <div>
                  <textarea placeholder="Mensagem (Opcional)" rows={1} className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-sm font-medium text-white placeholder-gray-400 focus:outline-none focus:border-primary/80 focus:bg-white/15 transition-all resize-none" />
                </div>
                
                <button 
                  type="submit" 
                  disabled={isSubmitting}
                  className="w-full bg-primary hover:bg-primary-dark text-white font-bold py-3.5 rounded-full uppercase text-sm flex items-center justify-center gap-2 transition-all duration-300 shadow-xl shadow-black/30 mt-2 disabled:opacity-70 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? "A enviar..." : "Agendar Visita"} 
                  {!isSubmitting && <ArrowRight size={16} />}
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Modal de Sucesso */}
      {isSuccess && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-in fade-in duration-300">
          <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-8 transform animate-in zoom-in duration-300 text-center space-y-4 relative">
            <div className="w-16 h-16 bg-green-50 text-green-600 rounded-full flex items-center justify-center mx-auto">
              <CheckCircle2 size={32} />
            </div>
            <div>
              <h3 className="text-2xl font-bold text-gray-900">Mensagem enviada!</h3>
              <p className="text-muted text-sm mt-2 leading-relaxed">
                Obrigado pelo seu contacto. A nossa equipa técnica irá analisar o seu pedido e entrará em contacto consigo brevemente.
              </p>
            </div>
            <button 
              onClick={() => setIsSuccess(false)}
              className="mt-2 w-full py-3 bg-primary hover:bg-primary-dark text-white font-medium rounded-full transition-all shadow-lg shadow-primary/20"
            >
              Fechar
            </button>
          </div>
        </div>
      )}
    </>
  );
}