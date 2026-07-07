import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export default function PoliticaPrivacidadePage() {
  return (
    <main>
      <Navbar />
      
      {/* Hero Interno */}
      <section className="bg-hero h-[250px] relative flex items-center">
        <div className="absolute inset-0 bg-black/70"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
          <Link href="/" className="inline-flex items-center gap-2 text-white/80 hover:text-white transition-colors mb-4 text-sm">
            <ArrowLeft size={16} /> Voltar para início
          </Link>
          <h1 className="text-4xl md:text-5xl font-bold text-white tracking-tight">
            Política de Privacidade
          </h1>
        </div>
      </section>

      {/* Conteúdo */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <p className="text-muted leading-relaxed">
            A IMPERUNICA está empenhada em proteger a privacidade dos seus utilizadores. Esta política explica como recolhemos, usamos e protegemos as suas informações pessoais.
          </p>
          
          <div className="space-y-4">
            <h2 className="text-xl font-bold text-foreground">1. Recolha de Informações</h2>
            <p className="text-muted leading-relaxed">
              Podemos recolher informações pessoais como nome, e-mail e número de telefone quando preenche os formulários no nosso site. Também recolhemos dados anónimos de navegação através de cookies.
            </p>
          </div>

          <div className="space-y-4">
            <h2 className="text-xl font-bold text-foreground">2. Utilização das Informações</h2>
            <p className="text-muted leading-relaxed">
              Utilizamos os seus dados para responder a pedidos de orçamento, agendar visitas técnicas e enviar comunicações relacionadas com os nossos serviços. Não partilhamos os seus dados com terceiros sem o seu consentimento explícito.
            </p>
          </div>

          <div className="space-y-4">
            <h2 className="text-xl font-bold text-foreground">3. Direitos do Utilizador</h2>
            <p className="text-muted leading-relaxed">
              Tem o direito de aceder, retificar ou eliminar os seus dados pessoais a qualquer momento. Para exercer esses direitos, entre em contacto connosco através do e-mail <a href="mailto:geral@imperunica.pt" className="text-primary hover:underline">geral@imperunica.pt</a>.
            </p>
          </div>

          <div className="space-y-4">
            <h2 className="text-xl font-bold text-foreground">4. Segurança</h2>
            <p className="text-muted leading-relaxed">
              Implementamos medidas de segurança técnicas e organizacionais para proteger os seus dados contra acessos não autorizados, perda ou destruição.
            </p>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}