
export type UserRole = 'VISITOR' | 'ADMIN';

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  author: string;
  date: string;
  image: string;
  category: 'Clinical' | 'Lifestyle' | 'Recipes' | 'Sustainability';
}

export interface Product {
  id: string;
  name: string;
  description: string;
  category: string;
  image: string;
  specs: string[];
}

export interface Career {
  id: string;
  title: string;
  type: string;
  location: string;
  description: string;
}

export interface GalleryImage {
  id: string;
  url: string;
  caption: string;
}

export interface PartnerCategory {
  id: string;
  title: string;
  description: string;
  iconName: string; // Used to map to Lucide icons
}

export interface SiteContent {
  heroTitle: string;
  heroSubtitle: string;
  heroImage: string;
  aboutMission: string;
  aboutVision: string;
  aboutStory: string;
  aboutValues: { title: string; description: string }[];
  impactStats: { label: string; value: string }[];
  products: Product[];
  blogPosts: BlogPost[];
  careers: Career[];
  gallery: GalleryImage[];
  // Partnership Registry fields
  partnershipHeroTitle: string;
  partnershipHeroSubtitle: string;
  partnershipCategories: PartnerCategory[];
  // Footer & Contact Settings
  contactEmail: string;
  contactPhone: string;
  contactAddress: string;
  footerDescription: string;
}

export interface ContactSubmission {
  id: string;
  name: string;
  email: string;
  type: 'General' | 'Partnership' | 'Career' | 'Consultation';
  message: string;
  date: string;
}
