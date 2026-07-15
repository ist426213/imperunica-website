"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Clock, ArrowRight, CheckCircle2, Navigation } from "lucide-react";
import { getServiceOptions, submitContact, ServiceOption } from "@/services/contact";

// Função para formatar o telefone com espaços (ex: 939221999 -> 939 221 999)
const formatPhone = (digits: string): string => {
  const cleaned = digits.replace(/\D/g, '').slice(0, 9);
  if (cleaned.length <= 3) return cleaned;
  if (cleaned.length <= 6) return `${cleaned.slice(0, 3)} ${cleaned.slice(3)}`;
  return `${cleaned.slice(0, 3)} ${cleaned.slice(3, 6)} ${cleaned.slice(6, 9)}`;
};

// Componente FadeIn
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

export default function ContactosPage() {
  const [serviceOptions, setServiceOptions] = useState<ServiceOption[]>([]);
  const [loadingOptions, setLoadingOptions] = useState(true);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    service: "",
    property_type: "",
    area: "",
    deadline: "",
    message: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    getServiceOptions()
      .then((data) => {
        setServiceOptions(data);
        setLoadingOptions(false);
      })
      .catch((error) => {
        console.error("Erro ao carregar serviços:", error);
        setLoadingOptions(false);
      });
  }, []);

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const raw = e.target.value.replace(/\D/g, '').slice(0, 9);
    const formatted = formatPhone(raw);
    setFormData((prev) => ({ ...prev, phone: formatted }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const phoneDigits = formData.phone.replace(/\s/g, '');
    if (!/^[0-9]{9}$/.test(phoneDigits)) {
      alert('O número de telefone deve ter exatamente 9 dígitos.');
      return;
    }

    setIsSubmitting(true);

    try {
      await new Promise((resolve) => setTimeout(resolve, 2000));

      await submitContact({
        name: formData.name,
        email: formData.email,
        phone: phoneDigits,
        service: formData.service || null,
        message: formData.message,
        source: 'contact_page',
        subject: formData.subject || '',
        property_type: formData.property_type || '',
        area: formData.area || '',
        deadline: formData.deadline || '',
      });

      setIsSuccess(true);
      formRef.current?.reset();
      setFormData({
        name: "",
        email: "",
        phone: "",
        subject: "",
        service: "",
        property_type: "",
        area: "",
        deadline: "",
        message: "",
      });
    } catch (error) {
      console.error("Erro ao enviar:", error);
    } finally {
      setIsSubmitting(false);
    }

    setTimeout(() => setIsSuccess(false), 5000);
  };

  // Morada completa para usar nos links
  const enderecoCompleto = "Rua Alzira Beatriz Pacheco, 17-A, 2620-069 Póvoa de Santo Adrião";
  // URL para direções com a morada textual (mais fiável que coordenadas)
  const googleMapsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(enderecoCompleto)}`;

  // Coordenadas aproximadas (podem ser ajustadas, mas usamos a morada para o link)
  const lat = 38.8085;
  const lng = -9.1673;

  if (loadingOptions) {
    return (
      <main>
        <div className="min-h-[400px] flex items-center justify-center">
          <p>Carregando...</p>
        </div>
      </main>
    );
  }

  return (
    <main>
      
      {/* Hero Interno com imagem local */}
      <FadeIn>
        <div className="relative h-[350px] w-full overflow-hidden">
          <Image
            src="/images/contacts/hero4.png"
            alt="Contactos"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-black/90" />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10 text-center">
              <h4 className="text-primary font-semibold tracking-[0.2em] text-xs uppercase mb-4">
                Fale Connosco
              </h4>
              <h1 className="text-4xl md:text-5xl font-bold text-white tracking-tight">
                Contactos
              </h1>
              <p className="text-gray-300 max-w-2xl mx-auto mt-4 text-lg leading-relaxed">
                Preencha os seus dados e, se desejar, conte-nos os detalhes da sua obra. 
                A nossa equipa responderá rapidamente.
              </p>
            </div>
          </div>
        </div>
      </FadeIn>

      {/* Conteúdo Principal */}
      <section className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
            
            {/* Coluna Esquerda: Informações de Contacto */}
            <FadeIn delay={0.1}>
              <div className="space-y-8">
                <div>
                  <h2 className="text-3xl font-bold text-foreground mb-4">Entre em contacto</h2>
                  <p className="text-muted leading-relaxed">
                    Utilizamos os contactos abaixo ou preencha o formulário. 
                    Os campos da obra são opcionais, mas quanto mais detalhes nos der, 
                    mais rápido poderemos preparar a sua proposta.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100 flex items-start gap-4 hover:shadow-md transition-shadow">
                    <div className="bg-primary/10 p-3 rounded-full flex-shrink-0">
                      <Phone size={20} className="text-primary" />
                    </div>
                    <div>
                      <h5 className="text-xs uppercase text-muted font-bold tracking-wide mb-0.5">Telefone</h5>
                      <div className="space-y-0.5">
                        <a href="tel:+351961911224" className="block text-foreground font-medium hover:text-primary transition-colors">
                          +351 961 911 224
                        </a>
                        <a href="tel:+351966452965" className="block text-foreground font-medium hover:text-primary transition-colors">
                          +351 966 452 965
                        </a>
                        <a href="tel:+351963840394" className="block text-foreground font-medium hover:text-primary transition-colors">
                          +351 963 840 394
                        </a>
                      </div>
                    </div>
                  </div>

                  <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100 flex items-start gap-4 hover:shadow-md transition-shadow">
                    <div className="bg-primary/10 p-3 rounded-full flex-shrink-0">
                      <Mail size={20} className="text-primary" />
                    </div>
                    <div>
                      <h5 className="text-xs uppercase text-muted font-bold tracking-wide mb-0.5">Email</h5>
                      <a href="mailto:info@imperunica.pt" className="text-foreground font-medium hover:text-primary transition-colors">
                        info@imperunica.pt
                      </a>
                    </div>
                  </div>

                  <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100 flex items-start gap-4 hover:shadow-md transition-shadow sm:col-span-2">
                    <div className="bg-primary/10 p-3 rounded-full flex-shrink-0">
                      <MapPin size={20} className="text-primary" />
                    </div>
                    <div>
                      <h5 className="text-xs uppercase text-muted font-bold tracking-wide mb-0.5">Morada</h5>
                      <p className="text-foreground font-medium">
                        Rua Alzira Beatriz Pacheco, nº 17-A<br />
                        2620-069 Póvoa de Santo Adrião
                      </p>
                      {/* Link "Como chegar" agora com a morada textual */}
                      <a 
                        href={googleMapsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-sm text-primary font-semibold hover:text-primary-dark transition-colors mt-1"
                      >
                        <Navigation size={14} />
                        Como chegar
                      </a>
                    </div>
                  </div>

                  <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100 flex items-start gap-4 hover:shadow-md transition-shadow sm:col-span-2">
                    <div className="bg-primary/10 p-3 rounded-full flex-shrink-0">
                      <Clock size={20} className="text-primary" />
                    </div>
                    <div>
                      <h5 className="text-xs uppercase text-muted font-bold tracking-wide mb-0.5">Horário</h5>
                      <p className="text-foreground font-medium">
                        Seg - Sex: 08:00 - 18:00
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </FadeIn>

            {/* Coluna Direita: Formulário */}
            <FadeIn delay={0.15}>
              <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6 md:p-8">
                <h3 className="text-xl font-bold text-foreground mb-1">Solicite um orçamento</h3>
                <p className="text-sm text-muted mb-6">
                  <span className="text-primary font-bold">*</span> Campos obrigatórios.
                </p>
                
                <form ref={formRef} onSubmit={handleSubmit} className="space-y-4">
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <input 
                        type="text" 
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        placeholder="Nome completo *" 
                        required
                        className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm text-foreground placeholder-gray-400 focus:outline-none focus:border-primary/60 focus:ring-2 focus:ring-primary/20 transition-all" 
                      />
                    </div>
                    <div>
                      <input 
                        type="email" 
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        placeholder="E-mail *" 
                        required
                        className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm text-foreground placeholder-gray-400 focus:outline-none focus:border-primary/60 focus:ring-2 focus:ring-primary/20 transition-all" 
                      />
                    </div>
                  </div>
                  
                  {/* Telefone com prefixo +351 e formatação automática */}
                  <div>
                    <div className="relative">
                      <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 font-medium flex items-center gap-1 pointer-events-none text-sm">
                        <span>🇵🇹 +351</span>
                      </span>
                      <input 
                        type="tel" 
                        name="phone"
                        value={formData.phone}
                        onChange={handlePhoneChange}
                        placeholder="XXX XXX XXX"
                        required
                        maxLength={11}
                        className="w-full border border-gray-200 rounded-lg pl-[90px] pr-4 py-3 text-sm text-foreground placeholder-gray-400 focus:outline-none focus:border-primary/60 focus:ring-2 focus:ring-primary/20 transition-all" 
                        title="Insira exatamente 9 dígitos (apenas números)"
                      />
                    </div>
                  </div>

                  <div className="pt-2 border-t border-gray-100 mt-2">
                    <p className="text-xs text-muted font-medium mb-3">Informações da obra (Opcional)</p>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <select 
                          name="subject"
                          value={formData.subject}
                          onChange={handleInputChange}
                          className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm text-gray-500 focus:outline-none focus:border-primary/60 focus:ring-2 focus:ring-primary/20 transition-all bg-white"
                        >
                          <option value="">Assunto</option>
                          <option value="orcamento">Pedido de Orçamento</option>
                          <option value="duvida">Dúvida Técnica</option>
                          <option value="parceria">Parcerias</option>
                          <option value="outro">Outros</option>
                        </select>
                      </div>
                      <div>
                        <select 
                          name="service"
                          value={formData.service}
                          onChange={handleInputChange}
                          required
                          className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm text-gray-500 focus:outline-none focus:border-primary/60 focus:ring-2 focus:ring-primary/20 transition-all bg-white"
                        >
                          <option value="">Tipo de serviço *</option>
                          {serviceOptions.map((service) => (
                            <option key={service.id} value={service.id}>
                              {service.label}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                      <div>
                        <select 
                          name="property_type"
                          value={formData.property_type}
                          onChange={handleInputChange}
                          className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm text-gray-500 focus:outline-none focus:border-primary/60 focus:ring-2 focus:ring-primary/20 transition-all bg-white"
                        >
                          <option value="">Tipo de propriedade</option>
                          <option value="residencial">Residencial</option>
                          <option value="comercial">Comercial</option>
                          <option value="industrial">Industrial</option>
                          <option value="institucional">Institucional</option>
                        </select>
                      </div>
                      <div>
                        <input 
                          type="text" 
                          name="area"
                          value={formData.area}
                          onChange={handleInputChange}
                          placeholder="Metragem aproximada (ex: 150m²)" 
                          className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm text-foreground placeholder-gray-400 focus:outline-none focus:border-primary/60 focus:ring-2 focus:ring-primary/20 transition-all" 
                        />
                      </div>
                    </div>

                    <div className="mt-4">
                      <select 
                        name="deadline"
                        value={formData.deadline}
                        onChange={handleInputChange}
                        className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm text-gray-500 focus:outline-none focus:border-primary/60 focus:ring-2 focus:ring-primary/20 transition-all bg-white"
                      >
                        <option value="">Prazo desejado</option>
                        <option value="urgente">Urgente (menos de 1 mês)</option>
                        <option value="medio">Até 3 meses</option>
                        <option value="longo">Mais de 3 meses</option>
                        <option value="indefinido">Ainda a definir</option>
                      </select>
                    </div>
                  </div>

                  <div className="mt-2">
                    <textarea 
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      placeholder="Descreva a sua obra ou dúvida (Opcional)" 
                      rows={3} 
                      className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm text-foreground placeholder-gray-400 focus:outline-none focus:border-primary/60 focus:ring-2 focus:ring-primary/20 transition-all resize-none" 
                    />
                  </div>

                  <button 
                    type="submit" 
                    disabled={isSubmitting}
                    className="w-full bg-primary hover:bg-primary-dark text-white font-bold py-3.5 rounded-full uppercase text-sm flex items-center justify-center gap-2 transition-all duration-300 shadow-lg shadow-primary/20 hover:shadow-primary/30 mt-2 disabled:opacity-70 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? "A enviar..." : "Enviar mensagem"} 
                    {!isSubmitting && <ArrowRight size={16} />}
                  </button>
                </form>
              </div>
            </FadeIn>

          </div>
        </div>
      </section>

      {/* Mapa */}
      <FadeIn delay={0.2}>
        <section className="bg-white py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-10">
              <h2 className="text-3xl font-bold text-foreground">Onde estamos</h2>
              <p className="text-muted mt-2">Venha visitar-nos ou contacte-nos para uma visita técnica</p>
            </div>
            
            <div className="rounded-2xl overflow-hidden shadow-lg border border-gray-100 h-[400px] relative">
              <iframe
                src={`https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3110.5!2d${lng}!3d${lat}!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzjCsDQ4JzMwLjYiTiA5wrAxMCcwMS4yIlw!5e0!3m2!1spt-PT!2spt!4v${Date.now()}`}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="absolute inset-0"
                title="Mapa Imperunica"
              />
              <div className="absolute bottom-4 right-4 z-10">
                <a
                  href={googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-white hover:bg-gray-50 text-primary font-semibold px-4 py-2 rounded-full shadow-md flex items-center gap-2 transition-colors text-sm border border-gray-200"
                >
                  <Navigation size={16} />
                  Abrir no Google Maps
                </a>
              </div>
            </div>
          </div>
        </section>
      </FadeIn>

      {/* Modal de Sucesso */}
      {isSuccess && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-in fade-in duration-300">
          <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-8 transform animate-in zoom-in duration-300 text-center space-y-4 relative">
            <div className="w-16 h-16 bg-green-50 text-green-600 rounded-full flex items-center justify-center mx-auto">
              <CheckCircle2 size={32} />
            </div>
            <div>
              <h3 className="text-2xl font-bold text-gray-900">Mensagem enviada!</h3>
              <p className="text-muted text-sm mt-2 leading-relaxed">
                Obrigado pelo seu contacto. A nossa equipa técnica irá analisar o seu pedido e entrará em contacto consigo brevemente.
              </p>
            </div>
            <button 
              onClick={() => setIsSuccess(false)}
              className="mt-2 w-full py-3 bg-primary hover:bg-primary-dark text-white font-medium rounded-full transition-all shadow-lg shadow-primary/20"
            >
              Fechar
            </button>
          </div>
        </div>
      )}
    </main>
  );
}