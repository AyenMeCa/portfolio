export interface Project {
  id: string;
  slug: string;
  number: string;
  title: string;
  description: string;
  shortDescription?: string;
  tags: string[];
  imageId?: string;
  featured?: boolean;
  href: string;
}

export interface ExperienceItem {
  id: string;
  position: string;
  company: string;
  description: string;
  technical?: string;
  icon?: 'square' | 'circle' | 'lines' | 'mixed' | 'custom';
}

export interface TechCategory {
  label: string;
  items: string[];
}

export interface NavItem {
  label: string;
  href: string;
  key: string;
}

export interface LabExperiment {
  id: string;
  number: string;
  category: 'MOTION' | 'LAYOUT' | 'COLORS' | 'COMPONENTS' | '3D';
  title: string;
  description: string;
  status?: 'IN PROGRESS' | 'COMPLETE';
  href?: string;
}

export interface SocialLink {
  label: string;
  href: string;
  external?: boolean;
}
