"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { CheckCircle2, Send } from "lucide-react";
import { getServiceOptions, submitContact, ServiceOption } from "@/services/contact";

export default function FormSection() {
  const [serviceOptions, setServiceOptions] = useState<ServiceOption[]>([]);
  const [selectedService, setSelectedService] = useState<string>("");
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    location: "", // novo campo
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [loadingOptions, setLoadingOptions] = useState(true);

  // Buscar opções de serviço da API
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
    if (name === "service") {
      setSelectedService(value);
    } else {
      setFormData({
        ...formData,
        [name]: value,
      });
    }
  };

  // Handler específico para o telefone com formatação automática
  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const raw = e.target.value.replace(/\D/g, '').slice(0, 9);
    // Formata com espaços a cada 3 dígitos: ex: 939 221 999
    const formatted = raw.replace(/(\d{3})(\d{3})(\d{3})/, '$1 $2 $3').trim();
    // Atualiza o estado com o valor bruto (apenas números) para enviar
    setFormData(prev => ({ ...prev, phone: raw }));
    // Mas também precisamos exibir o valor formatado no input
    // Vamos usar uma variável local para controlar a exibição
    // Melhor: usar o estado formatado para exibição, mas manter o raw no formData.
    // Vamos separar: criar um estado local para exibição.
    // Vou refazer: usar um estado displayPhone.
  };

  // Vou reestruturar para ter um estado separado para exibição do telefone formatado
  // Mas para simplificar, podemos usar o próprio valor do input e formatar no onChange
  // e guardar no formData apenas os dígitos. Vou fazer isso.

  // Para evitar conflitos, vou usar um estado local para o valor exibido no input
  const [displayPhone, setDisplayPhone] = useState("");

  const handlePhoneInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const raw = e.target.value.replace(/\D/g, '').slice(0, 9);
    // Formata com espaços
    let formatted = raw;
    if (raw.length > 3) {
      formatted = raw.slice(0,3) + ' ' + raw.slice(3);
    }
    if (raw.length > 6) {
      formatted = raw.slice(0,3) + ' ' + raw.slice(3,6) + ' ' + raw.slice(6);
    }
    setDisplayPhone(formatted);
    setFormData(prev => ({ ...prev, phone: raw }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validação extra do telefone (9 dígitos)
    if (!/^[0-9]{9}$/.test(formData.phone)) {
      alert('O número de telefone deve ter exatamente 9 dígitos.');
      return;
    }

    setIsSubmitting(true);

    try {
      // ⏳ Delay de 2 segundos para dar feedback visual
      await new Promise((resolve) => setTimeout(resolve, 2000));

      // Enviar para a API
      await submitContact({
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        service: selectedService || null,
        message: formData.message,
        source: 'form_section',
        subject: 'Pedido de Orçamento',
        property_type: '',
        area: '',
        deadline: '',
        location: formData.location, // adicionar campo location
      });

      setIsSuccess(true);
      setFormData({ name: "", phone: "", email: "", location: "", message: "" });
      setSelectedService("");
      setDisplayPhone("");
    } catch (error) {
      console.error("Erro ao enviar:", error);
    } finally {
      setIsSubmitting(false);
    }

    // Esconder mensagem de sucesso após 5 segundos
    setTimeout(() => setIsSuccess(false), 5000);
  };

  if (loadingOptions) {
    return (
      <section className="py-8 md:py-20 overflow-hidden" style={{
        background: "linear-gradient(180deg, #f8fafc 0%, #ffffff 100%)",
      }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p>Carregando opções...</p>
        </div>
      </section>
    );
  }

  return (
    <section className="py-8 md:py-20 overflow-hidden" style={{
      background: "linear-gradient(180deg, #f8fafc 0%, #ffffff 100%)",
    }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-10 lg:gap-16 items-center">
          
          {/* Lado Esquerdo - Imagem e Texto */}
          <div className="hidden lg:block order-2 lg:order-1">
            <div className="relative">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6" style={{
                background: "rgba(220, 38, 38, 0.06)",
                border: "1px solid rgba(220, 38, 38, 0.08)",
              }}>
                <span className="text-[10px] font-bold tracking-wider uppercase" style={{ color: "#991b1b" }}>
                  🚀 Comece agora
                </span>
              </div>

              <h2 className="text-3xl md:text-4xl font-bold mb-4" style={{ color: "#0f172a" }}>
                Conte-nos o que{" "}
                <span className="relative">
                  <span className="relative z-10" style={{ color: "#dc2626" }}>precisa</span>
                  <span className="absolute -bottom-1 left-0 right-0 h-1.5 rounded-full" style={{
                    background: "rgba(220, 38, 38, 0.15)",
                  }} />
                </span>
              </h2>

              <p className="text-base md:text-lg text-gray-600 leading-relaxed mb-6">
                Descreva o seu projeto e receba uma proposta personalizada. 
                A nossa equipa técnica analisa cada pedido com atenção.
              </p>

              <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                <div className="absolute inset-0" style={{
                  background: "linear-gradient(135deg, rgba(220, 38, 38, 0.05) 0%, rgba(0,0,0,0) 100%)",
                }} />
                <Image
                  src="/images/home/hero_building.png"
                  alt="Impermeabilização"
                  width={600}
                  height={400}
                  className="w-full h-[250px] md:h-[320px] object-cover"
                />
                <div className="absolute bottom-4 left-4 right-4 flex items-center gap-3 p-3 rounded-xl" style={{
                  background: "rgba(0, 0, 0, 0.6)",
                  backdropFilter: "blur(10px)",
                }}>
                  <div className="p-2 rounded-full" style={{
                    background: "rgba(220, 38, 38, 0.2)",
                  }}>
                    <CheckCircle2 size={16} className="text-primary" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-white">+190 Projetos</p>
                    <p className="text-[10px] text-gray-300">Clientes satisfeitos em todo o país</p>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-4 mt-6">
                <div className="flex items-center gap-2">
                  <span className="text-xl">⭐</span>
                  <span className="text-sm font-medium text-gray-600">4.9/5 Avaliação</span>
                </div>
                <div className="w-px h-6 bg-gray-200" />
                <div className="flex items-center gap-2">
                  <span className="text-xl">🏆</span>
                  <span className="text-sm font-medium text-gray-600">Certificados</span>
                </div>
                <div className="w-px h-6 bg-gray-200" />
                <div className="flex items-center gap-2">
                  <span className="text-xl">🔒</span>
                  <span className="text-sm font-medium text-gray-600">Dados Seguros</span>
                </div>
              </div>
            </div>
          </div>

          {/* Lado Direito - Formulário */}
          <div className="order-1 lg:order-2 w-full">
            <div className="lg:hidden mb-4">
              <h2 className="text-2xl font-bold" style={{ color: "#0f172a" }}>
                Conte-nos o que{" "}
                <span style={{ color: "#dc2626" }}>precisa</span>
              </h2>
              <p className="text-sm text-gray-600 mt-1">
                Preencha o formulário e receba uma proposta personalizada.
              </p>
            </div>

            <div className="bg-white rounded-2xl shadow-2xl p-5 md:p-6 lg:p-8 border" style={{
              borderColor: "rgba(226, 232, 240, 0.6)",
              boxShadow: "0 20px 60px rgba(0, 0, 0, 0.06)",
            }}>
              <div className="mb-4 md:mb-6">
                <h3 className="text-lg md:text-xl font-bold" style={{ color: "#0f172a" }}>
                  Solicitar Orçamento
                </h3>
                <p className="text-xs md:text-sm text-gray-500 mt-0.5 md:mt-1">
                  Preencha os campos abaixo e entraremos em contacto
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-3 md:space-y-4">
                {/* Select de Serviços - OBRIGATÓRIO */}
                <div>
                  <label className="text-[10px] md:text-xs font-semibold uppercase tracking-wider block mb-1.5 md:mb-2" style={{ color: "#64748b" }}>
                    Que serviço procura? *
                  </label>
                  <select
                    name="service"
                    value={selectedService}
                    onChange={handleInputChange}
                    required
                    className="w-full px-3 md:px-4 py-2.5 md:py-3 rounded-xl border focus:outline-none focus:ring-2 transition-all text-sm appearance-none"
                    style={{
                      borderColor: "#e2e8f0",
                      background: "#f8fafc",
                    }}
                  >
                    <option value="">Selecione um serviço</option>
                    {serviceOptions.map((service) => (
                      <option key={service.id} value={service.id}>
                        {service.label}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Nome - OBRIGATÓRIO */}
                <div>
                  <label className="text-[10px] md:text-xs font-semibold uppercase tracking-wider block mb-1" style={{ color: "#64748b" }}>
                    Nome completo *
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                    className="w-full px-3 md:px-4 py-2.5 md:py-3 rounded-xl border focus:outline-none focus:ring-2 transition-all text-sm"
                    style={{
                      borderColor: "#e2e8f0",
                      background: "#f8fafc",
                    }}
                    placeholder="Ex: João Silva"
                  />
                </div>

                {/* Telefone com bandeira e máscara */}
                <div>
                  <label className="text-[10px] md:text-xs font-semibold uppercase tracking-wider block mb-1" style={{ color: "#64748b" }}>
                    Telefone *
                  </label>
                  <div className="relative">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-600 font-medium flex items-center gap-1.5 pointer-events-none text-sm">
                      <span>🇵🇹 +351</span>
                    </span>
                    <input
                      type="tel"
                      name="phone"
                      placeholder="XXX XXX XXX"
                      value={displayPhone}
                      onChange={handlePhoneInput}
                      required
                      pattern="[0-9]{9}"
                      maxLength={11} // permite espaços
                      className="w-full pl-[108px] pr-4 py-2.5 md:py-3 rounded-xl border focus:outline-none focus:ring-2 transition-all text-sm"
                      style={{
                        borderColor: "#e2e8f0",
                        background: "#f8fafc",
                      }}
                      title="Insira exatamente 9 dígitos (apenas números)"
                    />
                  </div>
                </div>

                {/* Email - OBRIGATÓRIO */}
                <div>
                  <label className="text-[10px] md:text-xs font-semibold uppercase tracking-wider block mb-1" style={{ color: "#64748b" }}>
                    Email *
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    className="w-full px-3 md:px-4 py-2.5 md:py-3 rounded-xl border focus:outline-none focus:ring-2 transition-all text-sm"
                    style={{
                      borderColor: "#e2e8f0",
                      background: "#f8fafc",
                    }}
                    placeholder="exemplo@email.com"
                  />
                </div>

                {/* Local da obra - OBRIGATÓRIO (NOVO) */}
                <div>
                  <label className="text-[10px] md:text-xs font-semibold uppercase tracking-wider block mb-1" style={{ color: "#64748b" }}>
                    Local da obra *
                  </label>
                  <input
                    type="text"
                    name="location"
                    value={formData.location}
                    onChange={handleInputChange}
                    required
                    className="w-full px-3 md:px-4 py-2.5 md:py-3 rounded-xl border focus:outline-none focus:ring-2 transition-all text-sm"
                    style={{
                      borderColor: "#e2e8f0",
                      background: "#f8fafc",
                    }}
                    placeholder="Ex: Lisboa, Av. da Liberdade"
                  />
                </div>

                {/* Mensagem (opcional) */}
                <div>
                  <label className="text-[10px] md:text-xs font-semibold uppercase tracking-wider block mb-1" style={{ color: "#64748b" }}>
                    Mensagem (opcional)
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    rows={2}
                    className="w-full px-3 md:px-4 py-2.5 md:py-3 rounded-xl border focus:outline-none focus:ring-2 transition-all text-sm resize-none"
                    style={{
                      borderColor: "#e2e8f0",
                      background: "#f8fafc",
                    }}
                    placeholder="Descreva brevemente o seu projeto..."
                  />
                </div>

                {/* Botão */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-primary hover:bg-primary-dark text-white font-bold py-3.5 md:py-4 rounded-xl flex items-center justify-center gap-2 transition-all duration-300 hover:scale-[1.02] shadow-lg shadow-primary/20 disabled:opacity-70 disabled:cursor-not-allowed text-xs md:text-sm uppercase tracking-wider"
                >
                  {isSubmitting ? (
                    "A enviar..."
                  ) : (
                    <>
                      Enviar Pedido
                      <Send size={14} className="md:w-4 md:h-4" />
                    </>
                  )}
                </button>

                {isSuccess && (
                  <div className="p-3 md:p-4 rounded-xl flex items-center gap-3" style={{
                    background: "rgba(34, 197, 94, 0.06)",
                    border: "1px solid rgba(34, 197, 94, 0.15)",
                  }}>
                    <CheckCircle2 size={18} className="md:w-5 md:h-5 text-green-500 flex-shrink-0" />
                    <div>
                      <p className="text-xs md:text-sm font-semibold text-green-700">Pedido enviado com sucesso!</p>
                      <p className="text-[10px] md:text-xs text-green-600">Entraremos em contacto brevemente.</p>
                    </div>
                  </div>
                )}
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}