import Link from "next/link";
import Image from "next/image";
import { 
  ArrowRight, 
  CheckCircle2, 
  Home, 
  Building2, 
  Waves, 
  Car, 
  Layers, 
  Brush 
} from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import CtaBanner from "@/components/home/CtaBanner";

// Lista de serviços em detalhe
const servicos = [
  {
    titulo: "Coberturas e Terraços",
    descricao: "Sistemas completos para impermeabilização de coberturas planas, inclinadas e terraços, garantindo total estanqueidade contra infiltrações.",
    imagem: "https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?auto=format&fit=crop&q=80&w=800&h=500",
    icon: <Home size={28} className="text-white" />,
    items: ["Mantas asfálticas e PVC", "Tinta asfáltica de alta aderência", "Drenagem e proteção térmica"]
  },
  {
    titulo: "Fundações e Estruturas",
    descricao: "Proteção eficaz para fundações, cortinas, muros de arrimo e estruturas enterradas, evitando a penetração de água e umidade.",
    imagem: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&q=80&w=800&h=500",
    icon: <Building2 size={28} className="text-white" />,
    items: ["Impermeabilização de sapatas e vigas", "Proteção de paredes enterradas", "Drenagem perimetral"]
  },
  {
    titulo: "Piscinas e Reservatórios",
    descricao: "Soluções especializadas para piscinas, lagos artificiais e reservatórios de água, com materiais atóxicos e de alta durabilidade.",
    imagem: "https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?auto=format&fit=crop&q=80&w=800&h=500",
    icon: <Waves size={28} className="text-white" />,
    items: ["Argamassas poliméricas", "Mantelas de PVC para piscinas", "Revestimentos epóxi"]
  },
  {
    titulo: "Pisos e Estacionamentos",
    descricao: "Revestimentos de alta resistência para zonas de tráfego intenso, estacionamentos e pavimentos industriais.",
    // Imagem trocada por uma foto clara de um estacionamento/parque exterior
    imagem: "https://images.unsplash.com/photo-1506521781263-d8422e82f27a?auto=format&fit=crop&q=80&w=800&h=500",
    icon: <Car size={28} className="text-white" />,
    items: ["Pisos de epóxi e poliuretano", "Pintura de sinalização e tráfego", "Impermeabilização de lajes técnicas"]
  },
  {
    titulo: "Fachadas e Paredes",
    descricao: "Tratamento profissional para infiltrações em paredes externas, fachadas de edifícios e empenas cegas.",
    imagem: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=800&h=500",
    icon: <Layers size={28} className="text-white" />,
    items: ["Argamassas impermeabilizantes", "Silicone e selantes de fachada", "Pintura hidrofóbica"]
  },
  {
    titulo: "Membranas Líquidas",
    descricao: "Tecnologia de ponta em membranas líquidas que criam uma barreira contínua e elástica, ideal para áreas de difícil acesso.",
    imagem: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&q=80&w=800&h=500",
    icon: <Brush size={28} className="text-white" />,
    items: ["Poliureia e acrílicas", "Aplicação a frio e a quente", "Alta aderência e flexibilidade"]
  }
];

export default function ServicosPage() {
  return (
    <main>
      <Navbar />
      
      {/* Hero Interno */}
      <section className="bg-hero h-[400px] relative flex items-center">
        <div className="absolute inset-0 bg-black/70"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10 text-center">
          <h4 className="text-primary font-semibold tracking-[0.2em] text-xs uppercase mb-4">
            O que fazemos
          </h4>
          <h1 className="text-4xl md:text-5xl font-bold text-white tracking-tight">
            Nossos Serviços
          </h1>
          <p className="text-gray-300 max-w-2xl mx-auto mt-4 text-lg leading-relaxed">
            Da cobertura às fundações, entregamos soluções completas em impermeabilização, 
            com materiais certificados e mão-de-obra especializada para garantir a durabilidade da sua obra.
          </p>
        </div>
      </section>

      {/* Lista de Serviços */}
      <section className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
          {servicos.map((servico, idx) => (
            <div 
              key={idx} 
              className={`flex flex-col ${idx % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} gap-10 lg:gap-16 items-center`}
            >
              {/* Imagem do serviço */}
              <div className="w-full lg:w-1/2 relative h-64 md:h-80 lg:h-[350px] rounded-2xl overflow-hidden shadow-xl group">
                <Image 
                  src={servico.imagem} 
                  alt={servico.titulo} 
                  fill 
                  className="object-cover group-hover:scale-105 transition-transform duration-700" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                <div className="absolute bottom-4 left-4 flex items-center gap-3 text-white">
                  <div className="bg-primary p-3 rounded-full shadow-lg">
                    {servico.icon}
                  </div>
                  <span className="font-bold text-lg">{servico.titulo}</span>
                </div>
              </div>

              {/* Conteúdo do serviço */}
              <div className="w-full lg:w-1/2 space-y-4">
                <h3 className="text-2xl font-bold text-foreground">{servico.titulo}</h3>
                <p className="text-muted leading-relaxed">{servico.descricao}</p>
                <ul className="space-y-2 text-sm text-foreground/80 pt-2">
                  {servico.items.map((item, i) => (
                    <li key={i} className="flex items-center gap-2">
                      <CheckCircle2 size={16} className="text-primary flex-shrink-0" /> {item}
                    </li>
                  ))}
                </ul>
                <div className="pt-4">
                  {/* Link atualizado para a página de contactos */}
                  <Link 
                    href="/contactos" 
                    className="inline-flex items-center gap-2 text-primary font-semibold hover:text-primary-dark transition-colors uppercase text-sm tracking-wide"
                  >
                    Pedir orçamento para este serviço <ArrowRight size={14} />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Banner CTA */}
      <CtaBanner />

      <Footer />
    </main>
  );
}