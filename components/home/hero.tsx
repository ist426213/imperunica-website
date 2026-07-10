"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { ArrowRight, CalendarCheck, CheckCircle2, ChevronLeft, ChevronRight } from "lucide-react";

const slides = [
  {
    id: 1,
    image: "/images/home/hero5.png",
    title: "Impermeabilização e Isolamento",
    description:
      "Especialistas em impermeabilização de coberturas, terraços, varandas e fundações, complementada por soluções de isolamento térmico e acústico que aumentam o conforto, a eficiência energética e a durabilidade do edifício.",
  },
  {
    id: 2,
    image: "/images/home/hero_ceiling.png",
    title: "Substituição e Reparação",
    description:
      "Efetuamos a substituição e reparação de coberturas, telhados inclinados e coberturas planas, eliminando infiltrações, corrigindo danos estruturais e prolongando a vida útil do seu imóvel.",
  },
  {
    id: 3,
    image: "/images/home/hero_building.png",
    title: "Manutenção de Edifícios",
    description:
      "Prestamos serviços completos de manutenção preventiva e corretiva em edifícios residenciais, comerciais e industriais, preservando a segurança, a funcionalidade e a valorização do património.",
  },
  {
    id: 4,
    image: "/images/home/hero_painting.png",
    title: "Pintura Especializada",
    description:
      "Realizamos pintura técnica de telhados, fachadas e superfícies exteriores com revestimentos de elevada resistência às intempéries, renovando a estética do edifício e reforçando a sua proteção. E muito mais.",
  },
];

export default function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isSuccess, setIsSuccess] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    intervalRef.current = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 6000);

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, []);

  const goToPrevSlide = () => {
    setCurrentSlide((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
    resetTimer();
  };

  const goToNextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
    resetTimer();
  };

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
    resetTimer();
  };

  const resetTimer = () => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = setInterval(() => {
        setCurrentSlide((prev) => (prev + 1) % slides.length);
      }, 6000);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      formRef.current?.reset();
    }, 1500);
  };

  const currentSlideData = slides[currentSlide];

  return (
    <>
      <section className="min-h-[650px] lg:min-h-[750px] relative flex items-center overflow-hidden">
        {/* Container dos slides */}
        <div className="absolute inset-0 z-0">
          {slides.map((slide, index) => (
            <div
              key={slide.id}
              className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
                index === currentSlide ? "opacity-100" : "opacity-0"
              }`}
              style={{
                backgroundImage: `linear-gradient(to right, rgba(0,0,0,0.92) 0%, rgba(0,0,0,0.8) 40%, rgba(0,0,0,0.4) 100%), url('${slide.image}')`,
                backgroundSize: "cover",
                backgroundPosition: "center",
              }}
            />
          ))}
        </div>

        <div className="absolute top-0 left-0 right-0 h-[2px] bg-primary/40 z-20"></div>

        {/* Setas – visíveis apenas a partir de md */}
        <button
          onClick={goToPrevSlide}
          className="hidden md:flex absolute left-4 md:left-8 top-1/2 -translate-y-1/2 z-30 p-2 rounded-full bg-black/40 hover:bg-black/60 border border-white/20 text-white/80 hover:text-white transition-all duration-300 backdrop-blur-sm"
          aria-label="Slide anterior"
        >
          <ChevronLeft size={28} />
        </button>
        <button
          onClick={goToNextSlide}
          className="hidden md:flex absolute right-4 md:right-8 top-1/2 -translate-y-1/2 z-30 p-2 rounded-full bg-black/40 hover:bg-black/60 border border-white/20 text-white/80 hover:text-white transition-all duration-300 backdrop-blur-sm"
          aria-label="Próximo slide"
        >
          <ChevronRight size={28} />
        </button>

        {/* Conteúdo principal */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10 py-10 lg:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_0.8fr] gap-10 lg:gap-12 items-center">
            {/* Lado esquerdo */}
            <div className="text-white space-y-5 max-w-2xl">
              <div className="flex items-center gap-3">
                <span className="w-8 h-[2px] bg-primary"></span>
                <h4 className="text-primary font-semibold tracking-[0.15em] text-xs uppercase">
                  Protegemos o que é essencial
                </h4>
              </div>

              <h1 className="text-4xl md:text-5xl lg:text-5xl font-bold leading-[1.1] tracking-tight text-white">
                {currentSlideData.title}
              </h1>

              <p className="text-lg text-gray-200/90 leading-relaxed max-w-lg">
                {currentSlideData.description}
              </p>

              {/* Botões – em mobile ocupam 100% e centralizados */}
              <div className="flex flex-col md:flex-row flex-wrap gap-4 pt-1 w-full">
                <Link
                  href="/servicos"
                  className="w-full md:w-auto bg-primary hover:bg-primary-dark text-white font-bold px-6 md:px-8 py-4 md:py-3.5 rounded-full shadow-xl shadow-black/30 hover:scale-[1.02] transition-all duration-300 flex items-center justify-center gap-2 uppercase text-base md:text-sm"
                >
                  Ver Serviços <ArrowRight size={16} />
                </Link>
                <Link
                  href="/contactos"
                  className="w-full md:w-auto border border-white/40 hover:border-white text-white hover:bg-white/10 font-semibold px-6 md:px-8 py-4 md:py-3.5 rounded-full flex items-center justify-center gap-2 uppercase text-base md:text-sm transition-all duration-300"
                >
                  Pedir Orçamento
                </Link>
              </div>
            </div>

            {/* Formulário – com z-index e pointer-events para estabilidade */}
            <div className="flex justify-end pointer-events-auto relative z-10">
              <div className="w-full max-w-md bg-black/70 backdrop-blur-sm border border-white/15 rounded-2xl shadow-2xl shadow-black/40 p-6 md:p-7 text-white">
                <div className="flex items-center gap-3 mb-5 border-b border-white/10 pb-4">
                  <div className="bg-primary/20 p-2 rounded-full">
                    <CalendarCheck className="text-primary text-xl" />
                  </div>
                  <div>
                    <h5 className="font-bold text-lg leading-tight">Agenda Visita Técnica</h5>
                    <p className="text-sm text-gray-300/90 mt-0.5">Preencha e conheça as melhores soluções.</p>
                  </div>
                </div>

                <form ref={formRef} onSubmit={handleSubmit} className="space-y-3.5">
                  <input
                    type="text"
                    placeholder="Nome completo"
                    required
                    className="w-full bg-white/15 border border-white/20 rounded-xl px-4 py-2.5 text-sm font-medium text-white placeholder-gray-300 focus:outline-none focus:border-primary/80 focus:bg-white/20 transition-all"
                  />
                  <input
                    type="tel"
                    placeholder="Telefone"
                    required
                    className="w-full bg-white/15 border border-white/20 rounded-xl px-4 py-2.5 text-sm font-medium text-white placeholder-gray-300 focus:outline-none focus:border-primary/80 focus:bg-white/20 transition-all"
                  />
                  <input
                    type="email"
                    placeholder="E-mail"
                    required
                    className="w-full bg-white/15 border border-white/20 rounded-xl px-4 py-2.5 text-sm font-medium text-white placeholder-gray-300 focus:outline-none focus:border-primary/80 focus:bg-white/20 transition-all"
                  />
                  <input
                    type="text"
                    placeholder="Local da obra"
                    className="w-full bg-white/15 border border-white/20 rounded-xl px-4 py-2.5 text-sm font-medium text-white placeholder-gray-300 focus:outline-none focus:border-primary/80 focus:bg-white/20 transition-all"
                  />
                  <select
                    defaultValue=""
                    className="w-full bg-white/15 border border-white/20 rounded-xl px-4 py-2.5 text-sm font-medium text-white placeholder-gray-300 focus:outline-none focus:border-primary/80 focus:bg-white/20 transition-all appearance-none"
                  >
                    <option value="" disabled className="bg-[#1a1a2e] text-gray-300">
                      Selecione o tipo de serviço
                    </option>
                    <option value="coberturas" className="bg-[#1a1a2e] text-white">Coberturas e Terraços</option>
                    <option value="fundacoes" className="bg-[#1a1a2e] text-white">Fundações e Estruturas</option>
                    <option value="piscinas" className="bg-[#1a1a2e] text-white">Piscinas e Reservatórios</option>
                    <option value="pisos" className="bg-[#1a1a2e] text-white">Pisos e Estacionamentos</option>
                    <option value="fachadas" className="bg-[#1a1a2e] text-white">Fachadas e Paredes</option>
                    <option value="membranas" className="bg-[#1a1a2e] text-white">Membranas Líquidas</option>
                    <option value="outros" className="bg-[#1a1a2e] text-white">Outros</option>
                  </select>

                  <textarea
                    placeholder="Mensagem (opcional)"
                    rows={4}
                    className="w-full bg-white/15 border border-white/20 rounded-xl px-4 py-3 text-sm font-medium text-white placeholder-gray-300 focus:outline-none focus:border-primary/80 focus:bg-white/20 transition-all resize-none min-h-[100px]"
                  />

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-primary hover:bg-primary-dark text-white font-bold py-4 md:py-3 rounded-full uppercase text-base md:text-sm flex items-center justify-center gap-2 transition-all duration-300 shadow-xl shadow-black/30 mt-1 disabled:opacity-70 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? "A enviar..." : "Agendar Visita"}
                    {!isSubmitting && <ArrowRight size={16} />}
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>

        {/* Indicadores (bullets) */}
        <div className="absolute bottom-6 left-0 right-0 z-20 flex justify-center gap-3 md:gap-2.5">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={`w-4 h-4 md:w-3 md:h-3 rounded-full transition-all duration-300 ${
                index === currentSlide
                  ? "bg-primary scale-125 shadow-lg shadow-primary/50"
                  : "bg-white/50 hover:bg-white/80"
              }`}
              aria-label={`Ir para slide ${index + 1}`}
            />
          ))}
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