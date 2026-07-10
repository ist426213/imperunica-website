"use client";

import { useState, useRef } from "react";
import Link from "next/link";
import { MapPin, Phone, Mail, Clock, ArrowRight, CheckCircle2 } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export default function ContactosPage() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  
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
    <main>
      <Navbar />
      
      {/* Hero Interno */}
      <section className="bg-hero h-[350px] relative flex items-center">
        <div className="absolute inset-0 bg-black/70"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10 text-center">
          <h4 className="text-primary font-semibold tracking-[0.2em] text-xs uppercase mb-4">
            Fale Connosco
          </h4>
          <h1 className="text-4xl md:text-5xl font-bold text-white tracking-tight">
            Contactos
          </h1>
          <p className="text-gray-300 max-w-2xl mx-auto mt-4 text-lg leading-relaxed">
            Preencha os seus dados e, se desejar, conte-nos os detalhes da sua obra. 
            A nossa equipa responderá rapidamente.
          </p>
        </div>
      </section>

      {/* Conteúdo Principal */}
      <section className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
            
            {/* Coluna Esquerda: Informações de Contacto */}
            <div className="space-y-8">
              <div>
                <h2 className="text-3xl font-bold text-foreground mb-4">Entre em contacto</h2>
                <p className="text-muted leading-relaxed">
                  Utilizamos os contactos abaixo ou preencha o formulário. 
                  Os campos da obra são opcionais, mas quanto mais detalhes nos der, 
                  mais rápido poderemos preparar a sua proposta.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Telefone - atualizado com os 3 números */}
                <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100 flex items-start gap-4 hover:shadow-md transition-shadow">
                  <div className="bg-primary/10 p-3 rounded-full flex-shrink-0">
                    <Phone size={20} className="text-primary" />
                  </div>
                  <div>
                    <h5 className="text-xs uppercase text-muted font-bold tracking-wide mb-0.5">Telefone</h5>
                    <div className="space-y-0.5">
                      <a href="tel:+351961911224" className="block text-foreground font-medium hover:text-primary transition-colors">
                        +351 961 911 224
                      </a>
                      <a href="tel:+351966452965" className="block text-foreground font-medium hover:text-primary transition-colors">
                        +351 966 452 965
                      </a>
                      <a href="tel:+351963840394" className="block text-foreground font-medium hover:text-primary transition-colors">
                        +351 963 840 394
                      </a>
                    </div>
                  </div>
                </div>

                {/* Email - atualizado */}
                <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100 flex items-start gap-4 hover:shadow-md transition-shadow">
                  <div className="bg-primary/10 p-3 rounded-full flex-shrink-0">
                    <Mail size={20} className="text-primary" />
                  </div>
                  <div>
                    <h5 className="text-xs uppercase text-muted font-bold tracking-wide mb-0.5">Email</h5>
                    <a href="mailto:info@imperunica.pt" className="text-foreground font-medium hover:text-primary transition-colors">
                      info@imperunica.pt
                    </a>
                  </div>
                </div>

                {/* Morada - atualizada */}
                <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100 flex items-start gap-4 hover:shadow-md transition-shadow sm:col-span-2">
                  <div className="bg-primary/10 p-3 rounded-full flex-shrink-0">
                    <MapPin size={20} className="text-primary" />
                  </div>
                  <div>
                    <h5 className="text-xs uppercase text-muted font-bold tracking-wide mb-0.5">Morada</h5>
                    <p className="text-foreground font-medium">
                      Rua Alzira Beatriz Pacheco, nº 17-A<br />
                      2620-069 Póvoa de Santo Adrião
                    </p>
                  </div>
                </div>

                {/* Horário - mantido */}
                <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100 flex items-start gap-4 hover:shadow-md transition-shadow sm:col-span-2">
                  <div className="bg-primary/10 p-3 rounded-full flex-shrink-0">
                    <Clock size={20} className="text-primary" />
                  </div>
                  <div>
                    <h5 className="text-xs uppercase text-muted font-bold tracking-wide mb-0.5">Horário</h5>
                    <p className="text-foreground font-medium">
                      Seg - Sex: 08:00 - 18:00
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Coluna Direita: Formulário (inalterado) */}
            <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6 md:p-8">
              <h3 className="text-xl font-bold text-foreground mb-1">Solicite um orçamento</h3>
              <p className="text-sm text-muted mb-6">
                <span className="text-primary font-bold">*</span> Campos obrigatórios.
              </p>
              
              <form ref={formRef} onSubmit={handleSubmit} className="space-y-4">
                
                {/* Dados Pessoais */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <input 
                      type="text" 
                      placeholder="Nome completo *" 
                      required
                      className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm text-foreground placeholder-gray-400 focus:outline-none focus:border-primary/60 focus:ring-2 focus:ring-primary/20 transition-all" 
                    />
                  </div>
                  <div>
                    <input 
                      type="email" 
                      placeholder="E-mail *" 
                      required
                      className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm text-foreground placeholder-gray-400 focus:outline-none focus:border-primary/60 focus:ring-2 focus:ring-primary/20 transition-all" 
                    />
                  </div>
                </div>
                
                <div>
                  <input 
                    type="tel" 
                    placeholder="Telefone *" 
                    required
                    className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm text-foreground placeholder-gray-400 focus:outline-none focus:border-primary/60 focus:ring-2 focus:ring-primary/20 transition-all" 
                  />
                </div>

                {/* Detalhes da Obra (TODOS OPCIONAIS) */}
                <div className="pt-2 border-t border-gray-100 mt-2">
                  <p className="text-xs text-muted font-medium mb-3">Informações da obra (Opcional)</p>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <select 
                        defaultValue="" 
                        className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm text-gray-500 focus:outline-none focus:border-primary/60 focus:ring-2 focus:ring-primary/20 transition-all bg-white"
                      >
                        <option value="" disabled>Assunto</option>
                        <option value="orcamento">Pedido de Orçamento</option>
                        <option value="duvida">Dúvida Técnica</option>
                        <option value="parceria">Parcerias</option>
                        <option value="outro">Outros</option>
                      </select>
                    </div>
                    <div>
                      <select 
                        defaultValue="" 
                        className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm text-gray-500 focus:outline-none focus:border-primary/60 focus:ring-2 focus:ring-primary/20 transition-all bg-white"
                      >
                        <option value="" disabled>Tipo de serviço</option>
                        <option value="cobertura">Coberturas e Terraços</option>
                        <option value="fundacao">Fundações</option>
                        <option value="piscina">Piscinas e Reservatórios</option>
                        <option value="piso">Pisos e Estacionamentos</option>
                        <option value="fachada">Fachadas e Paredes</option>
                        <option value="outro">Outros Sistemas</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                    <div>
                      <select 
                        defaultValue="" 
                        className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm text-gray-500 focus:outline-none focus:border-primary/60 focus:ring-2 focus:ring-primary/20 transition-all bg-white"
                      >
                        <option value="" disabled>Tipo de propriedade</option>
                        <option value="residencial">Residencial</option>
                        <option value="comercial">Comercial</option>
                        <option value="industrial">Industrial</option>
                        <option value="institucional">Institucional</option>
                      </select>
                    </div>
                    <div>
                      <input 
                        type="text" 
                        placeholder="Metragem aproximada (ex: 150m²)" 
                        className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm text-foreground placeholder-gray-400 focus:outline-none focus:border-primary/60 focus:ring-2 focus:ring-primary/20 transition-all" 
                      />
                    </div>
                  </div>

                  <div className="mt-4">
                    <select 
                      defaultValue="" 
                      className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm text-gray-500 focus:outline-none focus:border-primary/60 focus:ring-2 focus:ring-primary/20 transition-all bg-white"
                    >
                      <option value="" disabled>Prazo desejado</option>
                      <option value="urgente">Urgente (menos de 1 mês)</option>
                      <option value="medio">Até 3 meses</option>
                      <option value="longo">Mais de 3 meses</option>
                      <option value="indefinido">Ainda a definir</option>
                    </select>
                  </div>
                </div>

                <div className="mt-2">
                  <textarea 
                    placeholder="Descreva a sua obra ou dúvida (Opcional)" 
                    rows={3} 
                    className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm text-foreground placeholder-gray-400 focus:outline-none focus:border-primary/60 focus:ring-2 focus:ring-primary/20 transition-all resize-none" 
                  />
                </div>

                <button 
                  type="submit" 
                  disabled={isSubmitting}
                  className="w-full bg-primary hover:bg-primary-dark text-white font-bold py-3.5 rounded-full uppercase text-sm flex items-center justify-center gap-2 transition-all duration-300 shadow-lg shadow-primary/20 hover:shadow-primary/30 mt-2 disabled:opacity-70 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? "A enviar..." : "Enviar mensagem"} 
                  {!isSubmitting && <ArrowRight size={16} />}
                </button>
              </form>
            </div>

          </div>
        </div>
      </section>

      <Footer />

      {/* Modal de Sucesso (Exatamente igual ao Hero) */}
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
    </main>
  );
}