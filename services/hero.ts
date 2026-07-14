// services/hero.ts

export interface HeroSlide {
  id: number;
  image: string;
  title: string;
  description: string;
}

export async function getHeroSlides(): Promise<HeroSlide[]> {
  const baseUrl = process.env.NEXT_PUBLIC_API_URL || '';
  const response = await fetch(`${baseUrl}/api/website/hero-slides`);
  
  if (!response.ok) {
    throw new Error('Failed to fetch hero slides');
  }
  
  const data: HeroSlide[] = await response.json();
  return data;
}