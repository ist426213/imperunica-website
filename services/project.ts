export interface Project {
  id: number;
  slug: string;          // <-- ADICIONADO
  title: string;
  category: string;
  location: string;
  cover_image: string;
  images: string[];
  description: string;
  area: string;
  prazo: string;
  tecnologia: string;
  materiais: string[];
  order: number;
}

const API_URL = process.env.NEXT_PUBLIC_API_URL || '';

export async function getProjects(): Promise<Project[]> {
  const res = await fetch(`${API_URL}/api/website/projects/`);
  if (!res.ok) throw new Error('Failed to fetch projects');
  return res.json();
}

export async function getHomeProjects(): Promise<Project[]> {
  const res = await fetch(`${API_URL}/api/website/projects/home/`);
  if (!res.ok) throw new Error('Failed to fetch home projects');
  return res.json();
}

// NOVA função para buscar por slug
export async function getProjectBySlug(slug: string): Promise<Project> {
  const res = await fetch(`${API_URL}/api/website/projects/${slug}/`);
  if (!res.ok) throw new Error('Project not found');
  return res.json();
}

// (opcional) manter a versão por ID, mas não é necessária