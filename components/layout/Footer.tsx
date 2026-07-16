import Link from "next/link";
import Image from "next/image";
import { MapPin, Phone, Mail, Clock, Share2, Globe, Users } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#111111] text-white pt-16 pb-6 border-t-4 border-primary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          
          {/* Col 1 - Logo */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Image 
                src="/images/logo.png" 
                alt="Logo Imperunica" 
                width={40} 
                height={40} 
                className="w-10 h-10 object-contain" 
              />
              <span className="text-xl font-bold text-primary tracking-tight">IMPERUNICA</span>
            </div>
            <p className="text-sm text-gray-400 leading-relaxed mb-4">
              Especialistas na proteção e reabilitação de edifícios: telhados, impermeabilizações, pinturas de fachadas e trabalhos em altura.
            </p>
            <div className="flex gap-4 text-gray-400 text-lg">
              <a href="#" className="hover:text-primary transition"><Share2 size={20} /></a>
              <a href="#" className="hover:text-primary transition"><Globe size={20} /></a>
              <a href="#" className="hover:text-primary transition"><Users size={20} /></a>
            </div>
          </div>

          {/* Col 2 - Navegação (mantida igual) */}
          <div>
            <h4 className="font-bold text-sm tracking-wider mb-4 text-primary">NAVEGAÇÃO</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><Link href="/" className="hover:text-white transition">Início</Link></li>
              <li><Link href="/sobre" className="hover:text-white transition">Sobre Nós</Link></li>
              <li><Link href="/servicos" className="hover:text-white transition">Serviços</Link></li>
              <li><Link href="/servicos" className="hover:text-white transition">Sistemas</Link></li>
              <li><Link href="/obras" className="hover:text-white transition">Obras</Link></li>
            </ul>
          </div>

          {/* Col 3 - Serviços (ATUALIZADO) */}
          <div>
            <h4 className="font-bold text-sm tracking-wider mb-4 text-primary">SERVIÇOS</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><Link href="/servicos" className="hover:text-white transition">Reparação e Substituição de telhados</Link></li>
              <li><Link href="/servicos" className="hover:text-white transition">Impermeabilização de coberturas planas</Link></li>
              <li><Link href="/servicos" className="hover:text-white transition">Impermeabilização de coberturas inclinadas</Link></li>
              <li><Link href="/servicos" className="hover:text-white transition">Impermeabilização de terraços</Link></li>
              <li><Link href="/servicos" className="hover:text-white transition">Pintura Interior e Exterior</Link></li>
            </ul>
          </div>

          {/* Col 4 - Contactos (mantida igual) */}
          <div>
            <h4 className="font-bold text-sm tracking-wider mb-4 text-primary">CONTACTOS</h4>
            <ul className="space-y-3 text-sm text-gray-400">
              <li className="flex items-start gap-3">
                <MapPin size={18} className="text-primary mt-1 flex-shrink-0" />
                <span>
                  Rua Alzira Beatriz Pacheco, nº 17-A<br />
                  2620-069 Póvoa de Santo Adrião
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={18} className="text-primary flex-shrink-0" />
                <div className="flex flex-col">
                  <a href="tel:+351961911224" className="hover:text-white transition">+351 961 911 224</a>
                  <a href="tel:+351966452965" className="hover:text-white transition">+351 966 452 965</a>
                  <a href="tel:+351963840394" className="hover:text-white transition">+351 963 840 394</a>
                </div>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={18} className="text-primary flex-shrink-0" />
                <a href="mailto:info@imperunica.pt" className="hover:text-white transition">info@imperunica.pt</a>
              </li>
              <li className="flex items-center gap-3">
                <Clock size={18} className="text-primary flex-shrink-0" />
                Seg - Sex: 08:00 - 18:00
              </li>
            </ul>
          </div>
        </div>

        {/* Rodapé inferior com copyright dinâmico */}
        <div className="border-t border-gray-800 pt-6 flex flex-col md:flex-row justify-between items-center text-xs text-gray-500">
          <p>&copy; {currentYear} Imperunica Impermeabilizações. Todos os direitos reservados.</p>
          <div className="flex gap-4 mt-4 md:mt-0">
            <Link href="/politica-de-privacidade" className="hover:text-white transition">Política de Privacidade</Link>
            <Link href="/politica-de-cookies" className="hover:text-white transition">Política de Cookies</Link>
            <Link href="/termos-e-condicoes" className="hover:text-white transition">Termos e Condições</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}