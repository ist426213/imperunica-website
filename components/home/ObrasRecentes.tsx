import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ArrowLeft } from "lucide-react";

// Slugs alterados para bater EXATAMENTE com os do data/obras.ts
const obras = [
  { 
    slug: "residencia-luxo-cascais",
    title: "Residência de Luxo em Cascais", 
    type: "Cascais, Portugal", 
    img: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=600&h=400" 
  },
  { 
    slug: "piscina-quinta-marinha",
    title: "Piscina Privada Quinta da Marinha", 
    type: "Cascais, Portugal", 
    img: "https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?auto=format&fit=crop&q=80&w=600&h=400" 
  },
  { 
    slug: "armazem-logistico-vila-nova-gaia",
    title: "Cobertura Armazém Logístico", 
    type: "Vila Nova de Gaia, Portugal", 
    img: "https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?auto=format&fit=crop&q=80&w=600&h=400" 
  },
];

export default function ObrasRecentes() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12">
          <div>
            <h4 className="text-primary font-semibold text-sm uppercase tracking-wider mb-2">Obras Recentes</h4>
            <h2 className="text-3xl font-bold text-foreground">Projetos que falam por nós</h2>
          </div>
          <Link href="/obras" className="mt-4 md:mt-0 border border-primary text-primary hover:bg-primary hover:text-white font-semibold px-6 py-2 rounded uppercase text-xs transition-all flex items-center gap-2">
            Ver Todas As Obras <ArrowRight size={14} />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative">
          {/* Botão esquerda (simulação de slider) */}
          <button className="absolute -left-4 top-1/2 -translate-y-1/2 bg-white p-2 rounded-full shadow-md hover:bg-gray-50 z-10 hidden lg:flex">
            <ArrowLeft size={20} className="text-primary" />
          </button>

          {obras.map((item) => (
            <Link 
              key={item.slug} 
              href={`/obras/${item.slug}`}
              className="group relative overflow-hidden rounded-xl shadow-sm hover:shadow-xl transition-all duration-300 cursor-pointer"
            >
              <div className="h-64 relative">
                <Image 
                  src={item.img} 
                  alt={item.title} 
                  fill 
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-500" 
                />
              </div>
              <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/80 to-transparent p-6 pt-12">
                <h3 className="text-white text-xl font-semibold">{item.title}</h3>
                <p className="text-gray-300 text-sm">{item.type}</p>
              </div>
            </Link>
          ))}

          {/* Botão direita (simulação de slider) */}
          <button className="absolute -right-4 top-1/2 -translate-y-1/2 bg-white p-2 rounded-full shadow-md hover:bg-gray-50 z-10 hidden lg:flex">
            <ArrowRight size={20} className="text-primary" />
          </button>
        </div>
      </div>
    </section>
  );
}