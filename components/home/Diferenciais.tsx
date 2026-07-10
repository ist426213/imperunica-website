import { ShieldCheck, User, Award, Lightbulb } from "lucide-react";

const items = [
  { icon: <ShieldCheck size={32} className="text-primary" />, title: "Qualidade Garantida", desc: "Materiais certificados e soluções de alto desempenho." },
  { icon: <User size={32} className="text-primary" />, title: "Equipa Especializada", desc: "Profissionais qualificados para cada desafio." },
  { icon: <Award size={32} className="text-primary" />, title: "Experiência Comprovada", desc: "Mais de 20 anos de atuação e centenas de obras." },
  { icon: <Lightbulb size={32} className="text-primary" />, title: "Soluções Sustentáveis", desc: "Compromisso com o ambiente e a sua durabilidade." },
];

export default function Diferenciais() {
  return (
    <section className="hidden md:block py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {items.map((item, idx) => (
          <div key={idx} className="flex flex-row gap-4 items-start p-6 rounded-lg border border-gray-100 hover:border-primary/30 transition-colors bg-card-hover">
            <div className="p-2 rounded-full bg-red-50 flex-shrink-0">
              {item.icon}
            </div>
            <div>
              <h3 className="font-bold text-foreground mb-1">{item.title}</h3>
              <p className="text-sm text-muted leading-relaxed">{item.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}