import type { LucideIcon } from 'lucide-react';

export interface Product {
  id: string;
  name: string;
  category: string;
  icon: LucideIcon;
  description: string;
  longDescription: string;
  features: string[];
  githubUrl?: string;
  liveUrl?: string;
}

export interface TeamMember {
  name: string;
  role: string;
  bio?: string;
  linkedin?: string;
}

export interface JobListing {
  id: string;
  title: string;
  department: string;
  location: string;
  type: string;
  tags: string[];
  description: string;
  requirements: string[];
}
