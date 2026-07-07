import { Quote } from "lucide-react";

const depoimentos = [
  { 
    quote: "Excelente qualidade de serviço e materiais. Cumprimos os prazos e o resultado final ficou acima do esperado.", 
    author: "João Pedro", 
    role: "Cliente Residencial",
    img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150&h=150"
  },
  { 
    quote: "Profissionais competentes e dedicados. Recomendo a Imperunica a qualquer pessoa que precise de um serviço de confiança.", 
    author: "Maria Santos", 
    role: "Arquiteta",
    img: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=150&h=150"
  },
  { 
    quote: "Solução eficaz para o nosso estacionamento. Duas visitas técnicas e o problema foi resolvido.", 
    author: "Carlos Almeida", 
    role: "Administrador de Condomínio",
    img: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=150&h=150"
  },
];

export default function Depoimentos() {
  return (
    <section className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-2 mb-12">
          <h4 className="text-foreground font-semibold text-sm uppercase tracking-wider">O que dizem os nossos clientes</h4>
          <div className="flex-1 h-px bg-border ml-4"></div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
          <button className="absolute -left-2 top-1/2 -translate-y-1/2 text-muted hover:text-primary transition-colors hidden md:block">
            <span className="text-4xl font-thin">&lt;</span>
          </button>

          {depoimentos.map((item, idx) => (
            <div key={idx} className="bg-white p-8 rounded-xl shadow-sm border border-border relative">
              <Quote className="absolute top-4 right-4 text-primary/20 size-10" />
              <p className="text-muted italic mb-6 leading-relaxed text-sm relative z-10">“{item.quote}”</p>
              <div className="flex items-center gap-4 pt-4 border-t border-border/50">
                <img src={item.img} alt={item.author} className="w-12 h-12 rounded-full object-cover" />
                <div>
                  <h5 className="text-sm font-bold text-foreground">{item.author}</h5>
                  <p className="text-xs text-muted">{item.role}</p>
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