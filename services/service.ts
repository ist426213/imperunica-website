export interface Service {
  id: number;
  title: string;
  slug: string;
  description: string;
  full_description: string;
  image: string;
  icon: string; // '' ou 'Home' etc.
  features: string[];
  order: number;
}

const API_URL = process.env.NEXT_PUBLIC_API_URL || '';

export async function getServices(): Promise<Service[]> {
  const res = await fetch(`${API_URL}/api/website/services/`);
  if (!res.ok) throw new Error('Failed to fetch services');
  return res.json();
}

export async function getHomeServices(): Promise<Service[]> {
  const res = await fetch(`${API_URL}/api/website/services/home/`);
  if (!res.ok) throw new Error('Failed to fetch home services');
  return res.json();
}