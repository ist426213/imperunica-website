"use client";

import { useState, useEffect } from "react";
import { notFound, useParams } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, MapPin, Layers, ArrowRight, X } from "lucide-react";
import { getProjectBySlug, Project } from "@/services/project";

// Componente Lightbox (modal)
function Lightbox({
  images,
  currentIndex,
  onClose,
  onPrev,
  onNext,
}: {
  images: string[];
  currentIndex: number;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}) {
  // Fechar com ESC
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onPrev();
      if (e.key === 'ArrowRight') onNext();
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [onClose, onPrev, onNext]);

  return (
    <div className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-4 animate-in fade-in duration-300">
      {/* Botão fechar */}
      <button
        onClick={onClose}
        className="absolute top-4 right-4 z-10 text-white/80 hover:text-white p-2 rounded-full bg-black/50 hover:bg-black/70 transition-colors"
      >
        <X size={32} />
      </button>

      {/* Imagem */}
      <div className="relative w-full h-full max-w-6xl max-h-[90vh]">
        <Image
          src={images[currentIndex]}
          alt={`Galeria ${currentIndex + 1}`}
          fill
          className="object-contain"
          sizes="90vw"
          priority
        />
      </div>

      {/* Navegação (setas) */}
      {images.length > 1 && (
        <>
          <button
            onClick={onPrev}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-white/60 hover:text-white p-2 rounded-full bg-black/50 hover:bg-black/70 transition-colors"
          >
            <ArrowLeft size={36} />
          </button>
          <button
            onClick={onNext}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-white/60 hover:text-white p-2 rounded-full bg-black/50 hover:bg-black/70 transition-colors"
          >
            <ArrowRight size={36} />
          </button>
          {/* Indicador de página */}
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-white/80 text-sm bg-black/50 px-4 py-1.5 rounded-full">
            {currentIndex + 1} / {images.length}
          </div>
        </>
      )}
    </div>
  );
}

// Componente Carrossel (com clique para abrir modal)
function ImageCarousel({ images }: { images: string[] }) {
  const [current, setCurrent] = useState(0);
  const [isModalOpen, setIsModalOpen] = useState(false);

  if (!images || images.length === 0) return <div className="h-64 bg-gray-200 rounded-xl" />;

  const prev = () => setCurrent((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  const next = () => setCurrent((prev) => (prev === images.length - 1 ? 0 : prev + 1));

  // Abre o modal com a imagem actual
  const openModal = () => setIsModalOpen(true);

  return (
    <>
      <div className="relative w-full h-[400px] md:h-[500px] lg:h-[600px] rounded-2xl overflow-hidden group">
        <div
          className="relative w-full h-full transition-opacity duration-500 cursor-pointer"
          onClick={openModal}
        >
          <Image
            src={images[current]}
            alt="Galeria da obra"
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors flex items-center justify-center">
            <span className="text-white opacity-0 group-hover:opacity-100 bg-black/50 px-3 py-1 rounded-full text-sm transition-opacity">
              Clique para ampliar
            </span>
          </div>
        </div>

        {/* Setas do carrossel (apenas se houver mais de 1 imagem) */}
        {images.length > 1 && (
          <>
            <button
              onClick={(e) => { e.stopPropagation(); prev(); }}
              className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white p-2 rounded-full shadow-md transition-colors text-gray-800 hover:text-primary"
            >
              <ArrowLeft size={24} />
            </button>
            <button
              onClick={(e) => { e.stopPropagation(); next(); }}
              className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white p-2 rounded-full shadow-md transition-colors text-gray-800 hover:text-primary"
            >
              <ArrowRight size={24} />
            </button>
          </>
        )}

        {/* Indicadores (bolinhas) */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
          {images.map((_, index) => (
            <button
              key={index}
              onClick={(e) => { e.stopPropagation(); setCurrent(index); }}
              className={`w-2.5 h-2.5 rounded-full transition-colors ${
                index === current ? "bg-primary" : "bg-white/60"
              }`}
            />
          ))}
        </div>
      </div>

      {/* Modal Lightbox */}
      {isModalOpen && (
        <Lightbox
          images={images}
          currentIndex={current}
          onClose={() => setIsModalOpen(false)}
          onPrev={prev}
          onNext={next}
        />
      )}
    </>
  );
}

export default function ObraDetalhePage() {
  const params = useParams();
  const slug = params.slug as string;
  const [project, setProject] = useState<Project | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getProjectBySlug(slug)
      .then((data) => {
        setProject(data);
        setLoading(false);
      })
      .catch(() => {
        setLoading(false);
        notFound();
      });
  }, [slug]);

  if (loading) {
    return (
      <main>
        <section className="bg-hero h-[300px] relative flex items-center">
          <div className="absolute inset-0 bg-black/60"></div>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
            <h1 className="text-4xl font-bold text-white">Carregando...</h1>
          </div>
        </section>
      </main>
    );
  }

  if (!project) return notFound();

  return (
    <main>
      {/* Hero interno... (igual ao anterior) */}
      <section className="bg-hero h-[300px] relative flex items-center">
        <div className="absolute inset-0 bg-black/60"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
          <Link href="/obras" className="inline-flex items-center gap-2 text-white/80 hover:text-white transition-colors mb-4 text-sm">
            <ArrowLeft size={16} /> Voltar para obras
          </Link>
          <h1 className="text-4xl md:text-5xl font-bold text-white tracking-tight">{project.title}</h1>
          <div className="flex items-center gap-4 mt-2 text-gray-300 text-sm">
            <span className="flex items-center gap-1">
              <MapPin size={16} className="text-primary" /> {project.location}
            </span>
            <span className="flex items-center gap-1">
              <Layers size={16} className="text-primary" /> {project.category}
            </span>
          </div>
        </div>
      </section>

      <section className="py-16 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <ImageCarousel images={project.images} />
            </div>
            <div className="space-y-6">
              {/* ... resto do conteúdo igual */ }
              <div>
                <h2 className="text-2xl font-bold text-foreground mb-3">Serviços executados</h2>
                <p className="text-muted leading-relaxed">{project.description}</p>
              </div>
              <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 space-y-4">
                <h3 className="font-bold text-lg text-foreground border-b border-gray-100 pb-3">Detalhes Técnicos</h3>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="text-muted block">Área</span>
                    <span className="font-semibold text-foreground">{project.area || '-'}</span>
                  </div>
                  <div>
                    <span className="text-muted block">Prazo</span>
                    <span className="font-semibold text-foreground">{project.prazo || '-'}</span>
                  </div>
                  <div className="col-span-2">
                    <span className="text-muted block">Tecnologia</span>
                    <span className="font-semibold text-foreground">{project.tecnologia || '-'}</span>
                  </div>
                  <div className="col-span-2">
                    <span className="text-muted block">Materiais utilizados</span>
                    <ul className="list-disc list-inside text-foreground font-medium mt-1">
                      {(project.materiais || []).map((mat, idx) => (
                        <li key={idx} className="text-sm">{mat}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
              <div className="flex gap-4 pt-2">
                <Link href="/contactos" className="bg-primary hover:bg-primary-dark text-white font-medium px-6 py-3 rounded-full flex items-center gap-2 transition-colors shadow-md shadow-primary/20">
                  Solicitar orçamento <ArrowRight size={16} />
                </Link>
                <Link href="/obras" className="border border-gray-300 hover:border-primary text-gray-700 hover:text-primary px-6 py-3 rounded-full transition-colors">
                  Ver mais obras
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}