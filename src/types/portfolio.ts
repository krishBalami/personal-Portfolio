export interface Project {
  id: string;
  name: string;
  category: string;
  shortDesc: string;
  fullDesc: string;
  year: string;
  image: string;
  gallery: string[];
  tags: string[];
  challenge: string;
  approach: string;
  result: string;
  tools: string[];
  liveUrl?: string;
  isFeatured?: boolean;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  iconName: string;
  highlights: string[];
}

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
  details: string[];
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  role: string;
  company: string;
  avatar: string;
  rating?: number;
}

export interface Stat {
  label: string;
  value: string;
  subtext: string;
}

export interface ContactFormData {
  name: string;
  email: string;
  projectType: string;
  message: string;
}
