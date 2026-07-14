const API_URL = process.env.NEXT_PUBLIC_API_URL || '';

export interface Testimonial {
  id: number;
  quote: string;
  author: string;
  role: string;
  image: string | null;
  order: number;
}

export async function getTestimonials(): Promise<Testimonial[]> {
  const res = await fetch(`${API_URL}/api/website/testimonials/`);
  if (!res.ok) throw new Error('Failed to fetch testimonials');
  return res.json();
}