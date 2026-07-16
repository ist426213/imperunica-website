"use client";

import { useState, useEffect } from "react";
import { Quote, ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";
import { getTestimonials, Testimonial } from "@/services/testimonial";

// Função auxiliar para formatar a data
const formatDate = (dateStr?: string | null): string => {
  if (!dateStr) return '';
  const date = new Date(dateStr);
  return date.toLocaleDateString('pt-PT', { 
    day: '2-digit', 
    month: 'short', 
    year: 'numeric' 
  });
};

// Componente de estrelas
const StarRating = ({ rating = 5 }: { rating?: number }) => {
  const filledStars = Math.min(Math.max(rating || 5, 0), 5);
  const stars = Array.from({ length: 5 }, (_, i) => i < filledStars);
  return (
    <div className="flex items-center gap-0.5 text-yellow-500">
      {stars.map((filled, idx) => (
        <span key={idx} className="text-sm leading-none">
          {filled ? '★' : '☆'}
        </span>
      ))}
    </div>
  );
};

export default function Depoimentos() {
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [loading, setLoading] = useState(true);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [slidesToShow, setSlidesToShow] = useState(3);

  // Determinar quantos slides mostrar com base no tamanho da tela
  useEffect(() => {
    const updateSlidesToShow = () => {
      if (window.innerWidth < 768) {
        setSlidesToShow(1);
      } else if (window.innerWidth < 1024) {
        setSlidesToShow(2);
      } else {
        setSlidesToShow(3);
      }
    };
    updateSlidesToShow();
    window.addEventListener('resize', updateSlidesToShow);
    return () => window.removeEventListener('resize', updateSlidesToShow);
  }, []);

  useEffect(() => {
    getTestimonials()
      .then((data) => {
        setTestimonials(data);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Erro ao carregar depoimentos:", error);
        setLoading(false);
      });
  }, []);

  const totalSlides = testimonials.length;
  const maxIndex = Math.max(0, totalSlides - slidesToShow);

  const goToPrev = () => {
    setCurrentIndex((prev) => Math.max(0, prev - 1));
  };

  const goToNext = () => {
    setCurrentIndex((prev) => Math.min(maxIndex, prev + 1));
  };

  if (loading) {
    return (
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-muted">Carregando depoimentos...</p>
        </div>
      </section>
    );
  }

  if (testimonials.length === 0) return null;

  // Garantir que o currentIndex não ultrapasse o máximo após carregar
  const safeIndex = Math.min(currentIndex, maxIndex);
  if (safeIndex !== currentIndex) {
    // Atualizar se necessário, mas não dentro do render – mover para um useEffect
    // Vamos manter simples e usar o safeIndex no slice
  }

  const visibleTestimonials = testimonials.slice(safeIndex, safeIndex + slidesToShow);

  return (
    <section className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-2 mb-12">
          <h4 className="text-foreground font-semibold text-sm uppercase tracking-wider">
            O que dizem os nossos clientes
          </h4>
          <div className="flex-1 h-px bg-border ml-4"></div>
        </div>

        <div className="relative">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {visibleTestimonials.map((item) => (
              <div 
                key={item.id} 
                className="bg-white p-8 rounded-xl shadow-sm border border-border relative flex flex-col"
              >
                <Quote className="absolute top-4 right-4 text-primary/20 size-10" />
                
                <StarRating rating={item.rating} />
                
                <p className="text-muted italic my-4 leading-relaxed text-sm relative z-10 flex-grow">
                  “{item.quote}”
                </p>
                
                {item.date && (
                  <p className="text-xs text-gray-400 mb-3">
                    {formatDate(item.date)}
                  </p>
                )}
                
                <div className="flex items-center gap-4 pt-4 border-t border-border/50 mt-auto">
                  {item.image ? (
                    <div className="relative w-12 h-12 rounded-full overflow-hidden flex-shrink-0">
                      <Image
                        src={item.image}
                        alt={item.author}
                        fill
                        className="object-cover"
                      />
                    </div>
                  ) : (
                    <div className="w-12 h-12 rounded-full bg-gray-200 flex items-center justify-center text-gray-500 text-xl font-bold flex-shrink-0">
                      {item.author.charAt(0)}
                    </div>
                  )}
                  <div>
                    <h5 className="text-sm font-bold text-foreground">{item.author}</h5>
                    <p className="text-xs text-muted">{item.role || "Cliente"}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Botões de navegação */}
          {totalSlides > slidesToShow && (
            <>
              <button
                onClick={goToPrev}
                disabled={safeIndex === 0}
                className="absolute -left-4 top-1/2 -translate-y-1/2 z-10 p-2 rounded-full bg-white shadow-md border border-border hover:bg-gray-50 disabled:opacity-30 disabled:cursor-not-allowed transition-all"
                aria-label="Anterior"
              >
                <ChevronLeft size={20} />
              </button>
              <button
                onClick={goToNext}
                disabled={safeIndex >= maxIndex}
                className="absolute -right-4 top-1/2 -translate-y-1/2 z-10 p-2 rounded-full bg-white shadow-md border border-border hover:bg-gray-50 disabled:opacity-30 disabled:cursor-not-allowed transition-all"
                aria-label="Próximo"
              >
                <ChevronRight size={20} />
              </button>
            </>
          )}
        </div>

        {/* Indicadores (opcional) */}
        {totalSlides > slidesToShow && (
          <div className="flex justify-center gap-2 mt-8">
            {Array.from({ length: Math.ceil(totalSlides / slidesToShow) }).map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentIndex(idx * slidesToShow)}
                className={`w-2 h-2 rounded-full transition-all ${
                  Math.floor(safeIndex / slidesToShow) === idx
                    ? 'bg-primary w-6'
                    : 'bg-gray-300'
                }`}
                aria-label={`Ir para página ${idx + 1}`}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}