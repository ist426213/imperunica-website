const API_URL = process.env.NEXT_PUBLIC_API_URL || '';

export interface ServiceOption {
  id: string;
  label: string;
}

export interface ContactFormData {
  name: string;
  email: string;
  phone: string;
  service: string | null;
  message: string;
  source: 'hero' | 'form_section' | 'contact_page';
  // campos opcionais
  location?: string;
  subject?: string;
  property_type?: string;
  area?: string;
  deadline?: string;
}

export async function getServiceOptions(): Promise<ServiceOption[]> {
  const res = await fetch(`${API_URL}/api/website/services/options/`);
  if (!res.ok) throw new Error('Failed to fetch service options');
  return res.json();
}

export async function submitContact(data: ContactFormData): Promise<void> {
  const res = await fetch(`${API_URL}/api/website/contact/`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  if (!res.ok) {
    const error = await res.json();
    throw new Error(error.detail || 'Failed to submit contact');
  }
}