import { Project } from '@/types';

export const projects: Project[] = [
  {
    id: 'roadit',
    slug: 'roadit',
    number: '01',
    title: 'Medical Inventory Platform',
    description:
      'A concurrency-safe inventory system syncing web and SharePoint through Microsoft Graph, built for RoadIT Solutions.',
    tags: ['Next.js', 'FastAPI', 'Microsoft Graph', 'OAuth 2.0'],
    featured: true,
    href: '/projects/roadit',
  },
  {
    id: 'licensing',
    slug: 'licensing',
    number: '02',
    title: 'Medical Software Licensing Platform',
    description:
      'License management with MFA, recovery codes and bilingual support, backed by 231 automated tests.',
    tags: ['TypeScript', 'MFA / TOTP', 'next-intl', 'Playwright'],
    featured: true,
    href: '/projects/licensing',
  },
  {
    id: 'sententia',
    slug: 'sententia',
    number: '03',
    title: 'Sententia',
    description:
      'A legal-tech assistant that finds and cites the right clause through semantic search and RAG.',
    tags: ['FastAPI', 'Pinecone', 'BFF', 'RAG'],
    featured: true,
    href: '/projects/sententia',
  },
  {
    id: 'banco-republica',
    slug: 'banco-republica',
    number: '04',
    title: 'Banco de la República — Power Platform',
    description:
      'Enterprise workflows and dashboards built on Power Apps, Power Automate and Power BI.',
    tags: ['Power Apps', 'Power Automate', 'Power BI'],
    featured: false,
    href: '#',
  },
  {
    id: 'innlab',
    slug: 'innlab',
    number: '05',
    title: 'INNLAB — API Integrations',
    description: 'WhatsApp Business Cloud API integrations for automated conversational flows.',
    tags: ['WhatsApp Cloud API', 'REST APIs'],
    featured: false,
    href: '#',
  },
];

export const featuredProjects = projects.filter((p) => p.featured);
