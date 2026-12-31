export type ProjectCategory = 'All' | 'Websites' | 'Mobile Apps' | 'CRM Systems';

export interface CoreFeatureGroup {
  title: string;
  points: string[];
}

export interface TechArchitectureGroup {
  category: string;
  items: { name: string; iconKey: string }[];
}

export interface MobileAppProject {
  kind: 'mobile';
  slug: string;
  name: string;
  categoryLabel: string;
  filterCategory: 'Mobile Apps';
  tagline: string;
  shortDescription: string;
  logo?: string;
  apkUrl: string;
  apkDownloadFilename: string;
  techStack: string[];
  techArchitecture: TechArchitectureGroup[];
  screenshots: string[];
  overview: string;
  coreFeatures: CoreFeatureGroup[];
  uiHighlights: string[];
}

export interface WebOrCrmProject {
  kind: 'web';
  id: string;
  slug: string;
  name: string;
  categoryLabel: 'Website' | 'CRM System';
  filterCategory: 'Websites' | 'CRM Systems';
  tagline: string;
  shortDescription: string;
  liveUrl: string;
  techStack: string[];
  techArchitecture: TechArchitectureGroup[];
  iconKey:
    | 'hotel'
    | 'utensils'
    | 'scale'
    | 'scissors'
    | 'flame'
    | 'stethoscope'
    | 'heart-pulse';
  overview: string;
  coreFeatures: CoreFeatureGroup[];
  uiHighlights: string[];
}

export type PortfolioProject = MobileAppProject | WebOrCrmProject;

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  features: string[];
  filterCategory: Exclude<ProjectCategory, 'All'>;
}

export interface TechItem {
  name: string;
  iconKey: string;
}

export interface TechCategory {
  title: string;
  subtitle: string;
  items: TechItem[];
}
