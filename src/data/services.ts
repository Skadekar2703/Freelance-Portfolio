import type { ServiceItem } from '../types/portfolio';

export const SERVICES: ServiceItem[] = [
  {
    id: 'website-development',
    title: 'Website Development',
    description:
      'Modern, responsive and high-performance websites designed to establish your online presence and grow your business.',
    features: [
      'Business Websites',
      'E-commerce Websites',
      'Landing Pages',
      'Custom Web Applications',
    ],
    filterCategory: 'Websites',
  },
  {
    id: 'mobile-app-development',
    title: 'Mobile App Development',
    description:
      'Feature-rich Android and cross-platform mobile applications with intuitive user experiences.',
    features: [
      'Android Applications',
      'Flutter Applications',
      'API Integration',
      'Authentication & Database Integration',
    ],
    filterCategory: 'Mobile Apps',
  },
  {
    id: 'crm-business-solutions',
    title: 'CRM & Business Solutions',
    description:
      'Custom business management systems that streamline operations and simplify everyday workflows.',
    features: [
      'Custom CRM Systems',
      'Admin Dashboards',
      'Inventory Management',
      'Business Automation',
    ],
    filterCategory: 'CRM Systems',
  },
];
