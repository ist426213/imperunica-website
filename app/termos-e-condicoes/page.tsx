import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export default function TermosCondicoesPage() {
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
            Termos e Condições
          </h1>
        </div>
      </section>

      {/* Conteúdo */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <p className="text-muted leading-relaxed">
            Ao aceder e utilizar este site, concorda com os seguintes Termos e Condições. Leia-os atentamente.
          </p>
          
          <div className="space-y-4">
            <h2 className="text-xl font-bold text-foreground">1. Aceitação dos Termos</h2>
            <p className="text-muted leading-relaxed">
              Ao navegar no site da IMPERUNICA, o utilizador aceita automaticamente estes termos. Caso não concorde, por favor, não utilize o nosso site.
            </p>
          </div>

          <div className="space-y-4">
            <h2 className="text-xl font-bold text-foreground">2. Propriedade Intelectual</h2>
            <p className="text-muted leading-relaxed">
              Todo o conteúdo do site, incluindo textos, imagens, logótipos e gráficos, é propriedade da IMPERUNICA e está protegido por leis de direitos de autor. É proibida a reprodução ou distribuição sem autorização prévia por escrito.
            </p>
          </div>

          <div className="space-y-4">
            <h2 className="text-xl font-bold text-foreground">3. Responsabilidade</h2>
            <p className="text-muted leading-relaxed">
              A IMPERUNICA não se responsabiliza por quaisquer danos diretos ou indiretos resultantes da utilização do site ou das informações nele contidas. As informações fornecidas são apenas para fins informativos.
            </p>
          </div>

          <div className="space-y-4">
            <h2 className="text-xl font-bold text-foreground">4. Alterações</h2>
            <p className="text-muted leading-relaxed">
              Reservamo-nos o direito de alterar estes termos a qualquer momento. As alterações entram em vigor a partir da data de publicação no site. Recomendamos a consulta periódica.
            </p>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}