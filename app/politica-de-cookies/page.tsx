import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export default function PoliticaCookiesPage() {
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
            Política de Cookies
          </h1>
        </div>
      </section>

      {/* Conteúdo */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <p className="text-muted leading-relaxed">
            Este site utiliza cookies para garantir a melhor experiência de navegação. Esta política explica o que são cookies e como os utilizamos.
          </p>
          
          <div className="space-y-4">
            <h2 className="text-xl font-bold text-foreground">1. O que são Cookies?</h2>
            <p className="text-muted leading-relaxed">
              Cookies são pequenos ficheiros de texto armazenados no seu navegador. Eles ajudam-nos a lembrar as suas preferências e a melhorar o desempenho do site.
            </p>
          </div>

          <div className="space-y-4">
            <h2 className="text-xl font-bold text-foreground">2. Tipos de Cookies que utilizamos</h2>
            <p className="text-muted leading-relaxed">
              <strong>Cookies Essenciais:</strong> Necessários para o funcionamento básico do site (navegação entre páginas).<br />
              <strong>Cookies Analíticos:</strong> Utilizamos ferramentas (como Google Analytics) para recolher informações anónimas sobre como os utilizadores interagem com o site, ajudando-nos a melhorá-lo.
            </p>
          </div>

          <div className="space-y-4">
            <h2 className="text-xl font-bold text-foreground">3. Como gerir os Cookies?</h2>
            <p className="text-muted leading-relaxed">
              Pode configurar as suas preferências de cookies no seu navegador (Chrome, Firefox, Safari, etc.) para bloquear ou eliminar cookies. No entanto, note que desativar cookies essenciais pode prejudicar a funcionalidade de algumas partes do site.
            </p>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}