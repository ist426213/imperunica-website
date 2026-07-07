import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Home, Waves, Car, Building2 } from "lucide-react";

const sistemas = [
  { 
    icon: <Home size={16} />, 
    title: "Coberturas", 
    desc: "Proteção total para coberturas e terraços.", 
    // NOVO LINK: Imagem nítida de um telhado com telhas
    img: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&q=80&w=600&h=400" 
  },
  { 
    icon: <Building2 size={16} />, 
    title: "Fundações", 
    desc: "Impermeabilização eficaz de fundações e estruturas.", 
    img: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&q=80&w=600&h=400" 
  },
  { 
    icon: <Waves size={16} />, 
    title: "Piscinas", 
    desc: "Soluções impermeáveis para piscinas e reservatórios.", 
    img: "https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?auto=format&fit=crop&q=80&w=600&h=400" 
  },
  { 
    icon: <Car size={16} />, 
    title: "Pisos e Estacionamentos", 
    desc: "Sistemas resistentes para zonas de tráfego.", 
    // NOVO LINK: Imagem clara de um estacionamento ao ar livre com marcações nítidas
    img: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&q=80&w=600&h=400" 
  },
];

export default function Sistemas() {
  return (
    <section className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h4 className="text-primary font-semibold text-sm uppercase tracking-wider mb-2">Os Nossos Sistemas</h4>
        <h2 className="text-3xl font-bold text-foreground mb-12">Soluções para cada necessidade</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {sistemas.map((item, idx) => (
            <div key={idx} className="group relative overflow-hidden rounded-xl bg-white shadow-md hover:shadow-xl transition-all duration-300">
              <div className="h-48 relative">
                <Image 
                  src={item.img} 
                  alt={item.title} 
                  fill 
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-500" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                <div className="absolute bottom-3 left-4 text-white flex items-center gap-2 bg-primary/80 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-semibold">
                  <span className="bg-white text-primary p-1 rounded-full">{item.icon}</span>
                  {item.title}
                </div>
              </div>
              <div className="p-5 text-left">
                <p className="text-sm text-muted leading-relaxed">{item.desc}</p>
                <Link href="/servicos" className="mt-4 inline-flex items-center text-primary font-semibold text-sm hover:text-primary-dark transition-colors">
                  SAIBA MAIS <ArrowRight size={14} className="ml-2" />
                </Link>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-10">
          <Link href="/servicos" className="inline-block border border-primary text-primary hover:bg-primary hover:text-white font-semibold px-8 py-3 rounded uppercase text-sm transition-all">
            Ver Todos Os Sistemas <ArrowRight size={16} className="ml-2 inline" />
          </Link>
        </div>
      </div>
    </section>
  );
}