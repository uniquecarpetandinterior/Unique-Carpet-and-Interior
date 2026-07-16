export interface Product {
  id: string;
  name: string;
  category: string;
  description: string;
  longDescription: string;
  image: string;
  priceRange: string;
  features: string[];
  isPopular?: boolean;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
  details: string;
  processSteps: string[];
}

export interface Project {
  id: string;
  title: string;
  category: string;
  location: string;
  image: string;
  beforeImage?: string;
  description: string;
  date: string;
  scale: string;
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  category: string;
  date: string;
  image: string;
  author: string;
  readTime: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  location: string;
  content: string;
  rating: number;
  date: string;
  avatar: string;
}
