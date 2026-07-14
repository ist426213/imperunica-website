"use client";

import { useState, useEffect } from "react";
import { Quote } from "lucide-react";
import Image from "next/image";
import { getTestimonials, Testimonial } from "@/services/testimonial";

export default function Depoimentos() {
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [loading, setLoading] = useState(true);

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

  return (
    <section className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-2 mb-12">
          <h4 className="text-foreground font-semibold text-sm uppercase tracking-wider">
            O que dizem os nossos clientes
          </h4>
          <div className="flex-1 h-px bg-border ml-4"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
          <button className="absolute -left-2 top-1/2 -translate-y-1/2 text-muted hover:text-primary transition-colors hidden md:block">
            <span className="text-4xl font-thin">&lt;</span>
          </button>

          {testimonials.map((item) => (
            <div key={item.id} className="bg-white p-8 rounded-xl shadow-sm border border-border relative">
              <Quote className="absolute top-4 right-4 text-primary/20 size-10" />
              <p className="text-muted italic mb-6 leading-relaxed text-sm relative z-10">
                “{item.quote}”
              </p>
              <div className="flex items-center gap-4 pt-4 border-t border-border/50">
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

          <button className="absolute -right-2 top-1/2 -translate-y-1/2 text-muted hover:text-primary transition-colors hidden md:block">
            <span className="text-4xl font-thin">&gt;</span>
          </button>
        </div>
      </div>
    </section>
  );
}