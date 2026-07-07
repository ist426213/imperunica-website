// data/obras.ts

export type Obra = {
  slug: string;
  titulo: string;
  categoria: string;
  local: string;
  capa: string;
  imagens: string[]; // galeria
  descricao: string;
  detalhes: {
    area: string;
    prazo: string;
    materiais: string[];
    tecnologia: string;
  };
};

export const obras: Obra[] = [
  {
    slug: "residencia-luxo-cascais",
    titulo: "Residência de Luxo em Cascais",
    categoria: "Residencial",
    local: "Cascais, Portugal",
    capa: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=800&h=600",
    imagens: [
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=1200&h=800",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&q=80&w=1200&h=800",
      "https://images.unsplash.com/photo-1600585154524-3f180b0b5c2e?auto=format&fit=crop&q=80&w=1200&h=800",
    ],
    descricao: "Projeto de impermeabilização completa para uma residência de alto padrão em Cascais. Foram aplicados sistemas de membranas asfálticas e pintura impermeabilizante em toda a cobertura, terraços e varandas, garantindo total estanqueidade e durabilidade.",
    detalhes: {
      area: "450 m²",
      prazo: "3 meses",
      materiais: ["Manta asfáltica", "Tinta acrílica", "Argamassa polimérica"],
      tecnologia: "Sistema de dupla camada com proteção térmica",
    },
  },
  {
    slug: "edificio-comercial-porto",
    titulo: "Edifício Comercial Porto Business",
    categoria: "Comercial",
    local: "Porto, Portugal",
    capa: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=800&h=600",
    imagens: [
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=1200&h=800",
      "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=1200&h=800",
      "https://images.unsplash.com/photo-1554469384-e58fac16e23a?auto=format&fit=crop&q=80&w=1200&h=800",
    ],
    descricao: "Impermeabilização de fachadas e cobertura do Edifício Porto Business. Utilizamos sistemas de membranas líquidas de poliuretano, garantindo proteção contra infiltrações e melhorando a eficiência energética do edifício.",
    detalhes: {
      area: "1.200 m²",
      prazo: "4 meses",
      materiais: ["Poliuretano", "Membrana líquida", "Selante elástico"],
      tecnologia: "Sistema de ventilação e drenagem integrado",
    },
  },
  {
    slug: "estacionamento-subterraneo",
    titulo: "Estacionamento Subterrâneo Centro",
    categoria: "Industrial",
    local: "Lisboa, Portugal",
    capa: "https://images.unsplash.com/photo-1542826438-bd32f43d626f?auto=format&fit=crop&q=80&w=800&h=600",
    imagens: [
      "https://images.unsplash.com/photo-1542826438-bd32f43d626f?auto=format&fit=crop&q=80&w=1200&h=800",
      "https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&q=80&w=1200&h=800",
      "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&q=80&w=1200&h=800",
    ],
    descricao: "Impermeabilização de laje de cobertura do estacionamento subterrâneo. Aplicação de pintura epóxi e sistema de drenagem, garantindo proteção contra água e produtos químicos.",
    detalhes: {
      area: "2.000 m²",
      prazo: "6 meses",
      materiais: ["Epóxi", "Tinta de tráfego", "Geotêxtil"],
      tecnologia: "Sistema de captação de águas pluviais",
    },
  },
  {
    slug: "piscina-quinta-marinha",
    titulo: "Piscina Privada Quinta da Marinha",
    categoria: "Residencial",
    local: "Cascais, Portugal",
    capa: "https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?auto=format&fit=crop&q=80&w=800&h=600",
    imagens: [
      "https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?auto=format&fit=crop&q=80&w=1200&h=800",
      "https://images.unsplash.com/photo-1580587771525-78b9dba3b1df?auto=format&fit=crop&q=80&w=1200&h=800",
      "https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&q=80&w=1200&h=800",
    ],
    descricao: "Piscina em formato orgânico com revestimento em pastilha e impermeabilização com argamassa polimérica. Inclui sistema de circulação e filtração de água.",
    detalhes: {
      area: "60 m²",
      prazo: "2 meses",
      materiais: ["Argamassa polimérica", "Pastilha cerâmica", "Manta PVC"],
      tecnologia: "Sistema de recirculação com bombas de baixo ruído",
    },
  },
  {
    slug: "complexo-desportivo-braga",
    titulo: "Complexo Desportivo Municipal",
    categoria: "Institucional",
    local: "Braga, Portugal",
    capa: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=800&h=600",
    imagens: [
      "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=1200&h=800",
      "https://images.unsplash.com/photo-1495364141860-b0d03eccd065?auto=format&fit=crop&q=80&w=1200&h=800",
      "https://images.unsplash.com/photo-1489944440615-453f2c511f38?auto=format&fit=crop&q=80&w=1200&h=800",
    ],
    descricao: "Impermeabilização das arquibancadas e cobertura do ginásio. Aplicação de membranas acrílicas e sistema de drenagem para garantir segurança e durabilidade.",
    detalhes: {
      area: "850 m²",
      prazo: "5 meses",
      materiais: ["Membrana acrílica", "Argamassa cimentícia", "Tinta epóxi"],
      tecnologia: "Drenagem de águas pluviais com calhas ocultas",
    },
  },
  {
    slug: "armazem-logistico-vila-nova-gaia",
    titulo: "Cobertura Armazém Logístico",
    categoria: "Industrial",
    local: "Vila Nova de Gaia, Portugal",
    capa: "https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?auto=format&fit=crop&q=80&w=800&h=600",
    imagens: [
      "https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?auto=format&fit=crop&q=80&w=1200&h=800",
      "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&q=80&w=1200&h=800",
      "https://images.unsplash.com/photo-1571127236794-81c87ccf1fb1?auto=format&fit=crop&q=80&w=1200&h=800",
    ],
    descricao: "Recuperação e impermeabilização da cobertura do armazém logístico. Utilização de manta asfáltica com proteção de alumínio, garantindo isolamento térmico e estanqueidade.",
    detalhes: {
      area: "3.500 m²",
      prazo: "8 meses",
      materiais: ["Manta asfáltica", "Tela de proteção", "Isolamento térmico"],
      tecnologia: "Sistema de ventilação de telhado",
    },
  },
];

// ADICIONE ESTA LINHA ABAIXO PARA CORRIGIR O ERRO:
export const categorias = ["Todos", "Residencial", "Comercial", "Industrial", "Institucional"];

// Função auxiliar para buscar obra por slug
export function getObraBySlug(slug: string): Obra | undefined {
  return obras.find((obra) => obra.slug === slug);
}