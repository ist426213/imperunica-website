"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";

// Componente FadeIn (igual às outras páginas)
function FadeIn({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
}

export default function PoliticaPrivacidadePage() {
  return (
    <main>
      
      {/* Hero Interno com imagem local */}
      <FadeIn>
        <div className="relative h-[250px] w-full overflow-hidden">
          <Image
            src="/images/contacts/hero4.png"
            alt="Política de Privacidade"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-black/70" />
          <div className="absolute inset-0 flex items-center">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
              <Link
                href="/"
                className="inline-flex items-center gap-2 text-white/80 hover:text-white transition-colors mb-4 text-sm"
              >
                <ArrowLeft size={16} /> Voltar para início
              </Link>
              <h1 className="text-4xl md:text-5xl font-bold text-white tracking-tight">
                Política de Privacidade
              </h1>
            </div>
          </div>
        </div>
      </FadeIn>

      {/* Conteúdo */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          
          <FadeIn delay={0.1}>
            <p className="text-muted leading-relaxed">
              A sua privacidade é importante para nós. É política da Imperunica respeitar a sua privacidade em relação a qualquer informação sua que possamos coletar no site Imperunica, e outros sites que possuímos e operamos.
            </p>
          </FadeIn>

          <FadeIn delay={0.15}>
            <div className="space-y-4">
              <h2 className="text-xl font-bold text-foreground">Recolha e Utilização de Informações</h2>
              <p className="text-muted leading-relaxed">
                Solicitamos informações pessoais apenas quando realmente precisamos delas para lhe fornecer um serviço. Fazemo-lo por meios justos e legais, com o seu conhecimento e consentimento. Também informamos por que estamos coletando e como será usado.
              </p>
              <p className="text-muted leading-relaxed">
                Apenas retemos as informações coletadas pelo tempo necessário para fornecer o serviço solicitado. Quando armazenamos dados, protegemo-los dentro de meios comercialmente aceitáveis para evitar perdas e roubos, bem como acesso, divulgação, cópia, uso ou modificação não autorizados.
              </p>
              <p className="text-muted leading-relaxed">
                Não compartilhamos informações de identificação pessoal publicamente ou com terceiros, exceto quando exigido por lei. O nosso site pode ter links para sites externos que não são operados por nós. Esteja ciente de que não temos controle sobre o conteúdo e práticas desses sites e não podemos aceitar responsabilidade por suas respectivas políticas de privacidade.
              </p>
              <p className="text-muted leading-relaxed">
                Você é livre para recusar a nossa solicitação de informações pessoais, entendendo que talvez não possamos fornecer alguns dos serviços desejados. O uso continuado de nosso site será considerado como aceitação de nossas práticas em torno de privacidade e informações pessoais. Se você tiver alguma dúvida sobre como lidamos com dados do usuário e informações pessoais, entre em contacto connosco.
              </p>
            </div>
          </FadeIn>

          <FadeIn delay={0.2}>
            <div className="space-y-4">
              <h2 className="text-xl font-bold text-foreground">Cookies e Publicidade</h2>
              <p className="text-muted leading-relaxed">
                O serviço Google AdSense que usamos para veicular publicidade usa um cookie DoubleClick para veicular anúncios mais relevantes em toda a Web e limitar o número de vezes que um determinado anúncio é exibido para você. Para mais informações sobre o Google AdSense, consulte as FAQs oficiais sobre privacidade do Google AdSense.
              </p>
              <p className="text-muted leading-relaxed">
                Utilizamos anúncios para compensar os custos de funcionamento deste site e fornecer financiamento para futuros desenvolvimentos. Os cookies de publicidade comportamental usados por este site foram projetados para garantir que você forneça os anúncios mais relevantes sempre que possível, rastreando anonimamente seus interesses e apresentando coisas semelhantes que possam ser do seu interesse.
              </p>
              <p className="text-muted leading-relaxed">
                Vários parceiros anunciam em nosso nome e os cookies de rastreamento de afiliados simplesmente nos permitem ver se nossos clientes acessaram o site através de um dos sites de nossos parceiros, para que possamos creditá-los adequadamente e, quando aplicável, permitir que nossos parceiros afiliados ofereçam qualquer promoção que possam fornecer para fazer uma compra.
              </p>
            </div>
          </FadeIn>

          <FadeIn delay={0.25}>
            <div className="space-y-4">
              <h2 className="text-xl font-bold text-foreground">Compromisso do Utilizador</h2>
              <p className="text-muted leading-relaxed">
                O usuário se compromete a fazer uso adequado dos conteúdos e da informação que o Imperunica oferece no site e com caráter enunciativo, mas não limitativo:
              </p>
              <ul className="list-disc list-inside text-muted leading-relaxed space-y-2 ml-4">
                <li>Não se envolver em atividades que sejam ilegais ou contrárias à boa fé à ordem pública;</li>
                <li>Não difundir propaganda ou conteúdo de natureza racista, xenofóbica, pixbet ou azar, qualquer tipo de pornografia ilegal, de apologia ao terrorismo ou contra os direitos humanos;</li>
                <li>Não causar danos aos sistemas físicos (hardwares) e lógicos (softwares) da Imperunica, de seus fornecedores ou terceiros, para introduzir ou disseminar vírus informáticos ou quaisquer outros sistemas de hardware ou software que sejam capazes de causar danos anteriormente mencionados.</li>
              </ul>
            </div>
          </FadeIn>

          <FadeIn delay={0.3}>
            <div className="space-y-4">
              <h2 className="text-xl font-bold text-foreground">Mais Informações</h2>
              <p className="text-muted leading-relaxed">
                Esperamos que esteja esclarecido e, como mencionado anteriormente, se houver algo que você não tem certeza se precisa ou não, geralmente é mais seguro deixar os cookies ativados, caso interaja com um dos recursos que você usa em nosso site.
              </p>
              <p className="text-muted leading-relaxed">
                Se tiver dúvidas sobre esta política, entre em contacto connosco através do e-mail{' '}
                <a href="mailto:info@imperunica.pt" className="text-primary hover:underline">
                  info@imperunica.pt
                </a>.
              </p>
            </div>
          </FadeIn>

        </div>
      </section>

    </main>
  );
}