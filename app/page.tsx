import Navbar from "@/components/layout/Navbar";
import Diferenciais from "@/components/home/Diferenciais";
import Sistemas from "@/components/home/Sistemas";
import Estatisticas from "@/components/home/Estatisticas";
import SobreProcesso from "@/components/home/SobreProcesso";
import ObrasRecentes from "@/components/home/ObrasRecentes";
import Depoimentos from "@/components/home/Depoimentos";
import MarcasParceiras from "@/components/home/MarcasParceiras";
import CtaBanner from "@/components/home/CtaBanner";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/home/hero";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <Diferenciais />
      <Sistemas />
      <Estatisticas />
      <SobreProcesso />
      <ObrasRecentes />
      <Depoimentos />
      <MarcasParceiras />
      <CtaBanner />
      <Footer />
    </main>
  );
}