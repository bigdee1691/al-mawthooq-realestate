export interface Property {
  id: string;
  slug: string;
  title: string;
  titleEn?: string;
  description: string;
  type: "sale" | "rent";
  category: PropertyCategory;
  price: number;
  currency: string;
  priceUnit?: "monthly" | "yearly" | "total";
  area: number;
  bedrooms: number;
  bathrooms: number;
  location: string;
  locationEn?: string;
  areaName: string;
  images: string[];
  features: string[];
  isFeatured: boolean;
  isNew: boolean;
  isVerified: boolean;
  agent: Agent;
  createdAt: string;
  views: number;
}

export type PropertyCategory =
  | "apartment"
  | "villa"
  | "land"
  | "commercial"
  | "office"
  | "studio"
  | "building"
  | "warehouse";

export interface Agent {
  id: string;
  slug: string;
  name: string;
  nameEn?: string;
  title: string;
  phone: string;
  whatsapp: string;
  email: string;
  image: string;
  bio: string;
  propertiesCount: number;
  rating: number;
  languages: string[];
}

export interface Area {
  id: string;
  slug: string;
  name: string;
  nameEn?: string;
  description: string;
  image: string;
  propertiesCount: number;
  averagePrice: number;
}

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  image: string;
  category: string;
  author: string;
  createdAt: string;
  readTime: number;
}

export interface Testimonial {
  id: string;
  name: string;
  text: string;
  rating: number;
  image?: string;
  location?: string;
}

export interface Service {
  id: string;
  title: string;
  titleEn: string;
  description: string;
  icon: string;
}

export interface FAQ {
  id: string;
  question: string;
  answer: string;
  category?: string;
}

export interface ContactFormData {
  name: string;
  phone: string;
  email: string;
  message: string;
  propertyInterest?: string;
}

export interface FilterState {
  type?: "sale" | "rent";
  category?: PropertyCategory;
  location?: string;
  priceMin?: number;
  priceMax?: number;
  bedroomsMin?: number;
  areaMin?: number;
  areaMax?: number;
  sortBy?: "newest" | "price-asc" | "price-desc" | "popular";
}
