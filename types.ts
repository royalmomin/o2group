
export interface Company {
  id: string;
  name: string;
  slug: string;
  shortDescription: string;
  fullDescription: string;
  imageUrl: string;
  bannerUrl?: string;
  externalLink?: string; // For School & Hospital
  tags: string[];

  contact?: {
    phone: string;
    email: string;
    address: string;
  };
}

export interface Product {
  id: string;
  companyId: string;
  productName: string;
  productImageUrl: string;
  flipkartUrl?: string;
  amazonUrl?: string;
  isActive: boolean;
  sortOrder: number;
  isFeatured: boolean;
  badges: string[];
}



export interface Job {
  id: string;
  title: string;
  department: string;
  company: string;
  location: string;
  type: 'Full-time' | 'Part-time' | 'Contract';
  postedDate: string;
  description: string;
  requirements?: string[];
  responsibilities?: string[];
}

export interface MDProfile {
  name: string;
  title: string;
  imageUrl: string;
  memorialMessage: string;
  quote: string;
  isVisible: boolean;
}

export interface Applicant {
  id: string;
  name: string;
  email: string;
  appliedFor: string; // Job Title
  company: string;
  appliedDate: string;
  status: 'New' | 'Reviewing' | 'Shortlisted' | 'Rejected';
  resumeUrl: string;
}

export interface Inquiry {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  message: string;
  date: string;
  status: 'New' | 'Read';
}

export interface Page {
  id: string;
  title: string;
  slug: string;
  status: 'Published' | 'Draft';
  lastModified: string;
  content?: string; // Simplified content block
}

export enum RoutePath {
  HOME = '/',
  CAREERS = '/careers',
  CONTACT = '/contact',
  COMPANY_DETAIL = '/company/:slug'
}