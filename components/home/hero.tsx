"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { ArrowRight, CalendarCheck, CheckCircle2, ChevronLeft, ChevronRight } from "lucide-react";
import { getHeroSlides, HeroSlide } from "@/services/hero";
import { getServiceOptions, ServiceOption, submitContact } from "@/services/contact";

// Função para formatar o telefone com espaços (ex: 939221999 -> 939 221 999)
const formatPhone = (digits: string): string => {
  const cleaned = digits.replace(/\D/g, '').slice(0, 9);
  if (cleaned.length <= 3) return cleaned;
  if (cleaned.length <= 6) return `${cleaned.slice(0, 3)} ${cleaned.slice(3)}`;
  return `${cleaned.slice(0, 3)} ${cleaned.slice(3, 6)} ${cleaned.slice(6, 9)}`;
};

export default function Hero() {
  const [slides, setSlides] = useState<HeroSlide[]>([]);
  const [loading, setLoading] = useState(true);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isSuccess, setIsSuccess] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  
  const touchStartX = useRef<number>(0);
  const touchEndX = useRef<number>(0);
  const sectionRef = useRef<HTMLElement>(null);

  const [serviceOptions, setServiceOptions] = useState<ServiceOption[]>([]);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    location: '',
    service: '',
    message: '',
  });

  useEffect(() => {
    Promise.all([
      getHeroSlides(),
      getServiceOptions()
    ])
      .then(([slidesData, optionsData]) => {
        setSlides(slidesData);
        setServiceOptions(optionsData);
        setLoading(false);
      })
      .catch(error => {
        console.error("Erro ao carregar dados:", error);
        setLoading(false);
      });
  }, []);

  useEffect(() => {
    if (slides.length === 0) return;
    intervalRef.current = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [slides]);

  const goToPrevSlide = () => {
    if (slides.length === 0) return;
    setCurrentSlide((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
    resetTimer();
  };

  const goToNextSlide = () => {
    if (slides.length === 0) return;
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
      if (slides.length > 0) {
        intervalRef.current = setInterval(() => {
          setCurrentSlide((prev) => (prev + 1) % slides.length);
        }, 6000);
      }
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const raw = e.target.value.replace(/\D/g, '').slice(0, 9);
    const formatted = formatPhone(raw);
    setFormData(prev => ({ ...prev, phone: formatted }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    const phoneDigits = formData.phone.replace(/\s/g, '');
    if (!/^[0-9]{9}$/.test(phoneDigits)) {
      alert('O número de telefone deve ter exatamente 9 dígitos.');
      return;
    }

    setIsSubmitting(true);

    try {
      await submitContact({
        name: formData.name,
        email: formData.email,
        phone: phoneDigits,
        service: formData.service || null,
        message: formData.message,
        source: 'hero',
        location: formData.location,
      });
      setIsSuccess(true);
      formRef.current?.reset();
      setFormData({ name: '', phone: '', email: '', location: '', service: '', message: '' });
    } catch (error) {
      console.error('Erro ao enviar formulário:', error);
      alert('Ocorreu um erro ao enviar o seu pedido. Por favor, tente novamente.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-[650px] lg:min-h-[750px] flex items-center justify-center bg-black text-white">
        Carregando...
      </div>
    );
  }

  if (slides.length === 0) return null;

  const currentSlideData = slides[currentSlide];

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.changedTouches[0].screenX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    touchEndX.current = e.changedTouches[0].screenX;
    const swipeThreshold = 50;
    const diff = touchStartX.current - touchEndX.current;
    if (Math.abs(diff) > swipeThreshold) {
      if (diff > 0) goToNextSlide();
      else goToPrevSlide();
    }
  };

  return (
    <>
      <section 
        ref={sectionRef}
        className="min-h-[650px] lg:min-h-[750px] relative flex items-center overflow-hidden"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        {/* Slides */}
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

        {/* Setas */}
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

        {/* Conteúdo */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10 py-8 sm:py-10 lg:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_0.8fr] gap-6 sm:gap-8 lg:gap-12 items-start lg:items-center">
            {/* Lado esquerdo */}
            <div className="text-white space-y-3 sm:space-y-4 md:space-y-5 max-w-2xl mx-auto lg:mx-0">
              <div className="flex items-center gap-3">
                <span className="w-8 h-[2px] bg-primary"></span>
                <h4 className="text-primary font-semibold tracking-[0.15em] text-[11px] sm:text-[10px] md:text-xs uppercase">
                  Protegemos o que é essencial
                </h4>
              </div>
              <h1 className="text-[38px] sm:text-5xl md:text-4xl lg:text-5xl font-bold leading-[1.1] tracking-tight text-white">
                {currentSlideData.title}
              </h1>
              <p className="text-[18px] sm:text-lg md:text-lg lg:text-lg text-gray-200/90 leading-relaxed max-w-lg font-light tracking-wide">
                {currentSlideData.description}
              </p>
              <div className="flex flex-col md:flex-row flex-wrap gap-4 pt-1 w-full">
                <Link
                  href="/servicos"
                  className="w-full sm:w-auto bg-primary hover:bg-primary-dark text-white font-bold px-6 sm:px-8 md:px-8 py-4 sm:py-3.5 md:py-3.5 rounded-full shadow-xl shadow-black/30 hover:scale-[1.02] transition-all duration-300 flex items-center justify-center gap-2 uppercase text-sm sm:text-sm md:text-sm tracking-wide"
                >
                  Ver Serviços <ArrowRight size={16} />
                </Link>
                <Link
                  href="/contactos"
                  className="w-full sm:w-auto border border-white/40 hover:border-white text-white hover:bg-white/10 font-semibold px-6 sm:px-8 md:px-8 py-4 sm:py-3.5 md:py-3.5 rounded-full flex items-center justify-center gap-2 uppercase text-sm sm:text-sm md:text-sm transition-all duration-300"
                >
                  Pedir Orçamento
                </Link>
              </div>
            </div>

            {/* Formulário */}
            <div className="hidden lg:flex justify-end pointer-events-auto relative z-10">
              <div className="w-full max-w-md bg-black/70 backdrop-blur-sm border border-white/15 rounded-2xl shadow-2xl shadow-black/40 p-6 md:p-7 text-white">
                <div className="flex items-center gap-3 mb-5 border-b border-white/10 pb-4">
                  <div className="bg-primary/20 p-2 rounded-full">
                    <CalendarCheck className="text-primary text-xl" />
                  </div>
                  <div>
                    <h5 className="font-bold text-base md:text-lg leading-tight">Agenda Visita Técnica</h5>
                    <p className="text-xs md:text-sm text-gray-300/90 mt-0.5">Preencha e conheça as melhores soluções.</p>
                  </div>
                </div>

                <form ref={formRef} onSubmit={handleSubmit} className="space-y-3 md:space-y-3.5">
                  <input
                    type="text"
                    name="name"
                    placeholder="Nome completo *"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                    className="w-full bg-white/15 border border-white/20 rounded-xl px-4 py-2 md:py-2.5 text-sm font-medium text-white placeholder-gray-300 focus:outline-none focus:border-primary/80 focus:bg-white/20 transition-all"
                  />

                  {/* Telefone com prefixo "Telefone" e "+351" com fundos diferenciados */}
                  <div className="flex items-stretch rounded-xl overflow-hidden border border-white/20 focus-within:border-primary/80 focus-within:ring-2 focus-within:ring-primary/20 transition-all">
                    <div className="flex items-stretch">
                      <span className="bg-white/5 px-4 py-2 md:py-2.5 text-sm font-medium text-white/80 flex items-center whitespace-nowrap border-r border-white/10">
                        Telefone
                      </span>
                      <span className="bg-white/10 px-3 py-2 md:py-2.5 text-sm font-medium text-white/90 flex items-center whitespace-nowrap border-r border-white/10">
                        🇵🇹 +351
                      </span>
                    </div>
                    <input
                      type="tel"
                      name="phone"
                      placeholder="XXX XXX XXX"
                      value={formData.phone}
                      onChange={handlePhoneChange}
                      required
                      maxLength={11}
                      className="flex-1 bg-white/15 px-4 py-2 md:py-2.5 text-sm font-medium text-white placeholder-gray-300 focus:outline-none transition-all"
                      title="Insira exatamente 9 dígitos (apenas números)"
                    />
                  </div>

                  <input
                    type="email"
                    name="email"
                    placeholder="E-mail *"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    className="w-full bg-white/15 border border-white/20 rounded-xl px-4 py-2 md:py-2.5 text-sm font-medium text-white placeholder-gray-300 focus:outline-none focus:border-primary/80 focus:bg-white/20 transition-all"
                  />

                  <input
                    type="text"
                    name="location"
                    placeholder="Local da obra *"
                    value={formData.location}
                    onChange={handleInputChange}
                    required
                    className="w-full bg-white/15 border border-white/20 rounded-xl px-4 py-2 md:py-2.5 text-sm font-medium text-white placeholder-gray-300 focus:outline-none focus:border-primary/80 focus:bg-white/20 transition-all"
                  />

                  <select
                    name="service"
                    value={formData.service}
                    onChange={handleInputChange}
                    required
                    className="w-full bg-white/15 border border-white/20 rounded-xl px-4 py-2 md:py-2.5 text-sm font-medium text-white placeholder-gray-300 focus:outline-none focus:border-primary/80 focus:bg-white/20 transition-all appearance-none"
                  >
                    <option value="" disabled className="bg-[#1a1a2e] text-gray-300">
                      Selecione o tipo de serviço *
                    </option>
                    {serviceOptions.map((option) => (
                      <option key={option.id} value={option.id} className="bg-[#1a1a2e] text-white">
                        {option.label}
                      </option>
                    ))}
                    <option value="outros" className="bg-[#1a1a2e] text-white">Outros</option>
                  </select>

                  <textarea
                    name="message"
                    placeholder="Mensagem (opcional)"
                    rows={3}
                    value={formData.message}
                    onChange={handleInputChange}
                    className="w-full bg-white/15 border border-white/20 rounded-xl px-4 py-2 md:py-3 text-sm font-medium text-white placeholder-gray-300 focus:outline-none focus:border-primary/80 focus:bg-white/20 transition-all resize-none min-h-[80px] md:min-h-[100px]"
                  />

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-primary hover:bg-primary-dark text-white font-bold py-3.5 md:py-3 rounded-full uppercase text-sm md:text-sm flex items-center justify-center gap-2 transition-all duration-300 shadow-xl shadow-black/30 mt-1 disabled:opacity-70 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? "A enviar..." : "Agendar Visita"}
                    {!isSubmitting && <ArrowRight size={16} />}
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>

        {/* Indicadores */}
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

        <div className="absolute bottom-20 left-1/2 -translate-x-1/2 z-20 lg:hidden">
          <div className="flex items-center gap-1 text-white/30 text-xs animate-pulse">
            <span className="block w-1 h-1 rounded-full bg-white/30"></span>
            <span className="block w-1 h-1 rounded-full bg-white/30"></span>
            <span className="block w-1 h-1 rounded-full bg-white/30"></span>
            <span className="text-[8px] tracking-wider ml-1 font-light">DESLIZE</span>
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