import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ClipboardList, CheckCircle2, FileSignature, UserCheck } from "lucide-react";

export default function SobreProcesso() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        
        {/* Left Text */}
        <div>
          <h4 className="text-primary font-semibold text-sm uppercase tracking-wider mb-2">Visita Técnica e Diagnóstico</h4>
          <h2 className="text-3xl font-bold text-foreground mb-6">Agendamos uma visita,<br/>apresentamos a melhor solução.</h2>
          <p className="text-muted mb-6 leading-relaxed">
            A nossa equipa avalia o seu projeto no local, identificando as necessidades específicas e apresentando a melhor solução técnica para sua obra.
          </p>
          <ul className="space-y-3 mb-8 text-sm font-medium text-gray-700">
            <li className="flex items-center gap-3"><CheckCircle2 size={18} className="text-primary flex-shrink-0" /> Análise técnica especializada</li>
            <li className="flex items-center gap-3"><ClipboardList size={18} className="text-primary flex-shrink-0" /> Relatório detalhado e personalizado</li>
            <li className="flex items-center gap-3"><FileSignature size={18} className="text-primary flex-shrink-0" /> Proposta de solução adequada</li>
            <li className="flex items-center gap-3"><UserCheck size={18} className="text-primary flex-shrink-0" /> Acompanhamento até à conclusão da obra</li>
          </ul>
          {/* Link atualizado para a página Sobre */}
          <Link href="/sobre" className="inline-block border border-primary text-primary hover:bg-primary hover:text-white font-semibold px-8 py-3 rounded uppercase text-sm transition-all">
            Saiba Mais Sobre O Processo <ArrowRight size={16} className="ml-2 inline" />
          </Link>
        </div>

        {/* Right Image with Floating Card */}
        <div className="relative">
          <div className="relative rounded-xl overflow-hidden shadow-2xl h-[450px] w-full">
            <Image 
              src="https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?auto=format&fit=crop&q=80&w=800&h=600" 
              alt="Equipe Imperunica" 
              fill 
              className="object-cover" 
            />
          </div>
          {/* Floating Card Mockup */}
          <div className="absolute -bottom-6 -right-6 bg-white p-4 rounded-lg shadow-xl max-w-[200px] hidden md:block border-l-4 border-primary">
             <div className="bg-primary/10 p-2 rounded-full w-fit mb-2 text-primary"><ClipboardList size={20} /></div>
             <h5 className="font-bold text-sm text-primary">Garantia de Qualidade</h5>
             <p className="text-[10px] text-muted mt-1">Utilizamos materiais certificados e técnicas inovadoras.</p>
          </div>
        </div>
      </div>
    </section>
  );
}