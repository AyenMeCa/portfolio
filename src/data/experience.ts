import { ExperienceItem } from '@/types';

export const experience: ExperienceItem[] = [
  {
    id: 'roadit',
    position: 'Fullstack Developer',
    company: 'RoadIT Solutions',
    description:
      'Built a medical inventory platform syncing web and SharePoint via Microsoft Graph, with optimistic concurrency control.',
    technical: 'Integrated Microsoft Graph API with OAuth 2.0 end-to-end authentication.',
    icon: 'mixed',
  },
  {
    id: 'licensing',
    position: 'Frontend Developer',
    company: 'Medical Software Company',
    description:
      'Built a Next.js licensing platform with MFA/TOTP, recovery codes and bilingual support.',
    technical: '231 tests across Vitest, Testing Library and Playwright.',
    icon: 'square',
  },
  {
    id: 'sententia',
    position: 'Frontend Developer',
    company: 'Sententia',
    description:
      'Legal-tech platform combining semantic search with a conversational interface over legal documents.',
    technical: 'Built the RAG-powered assistant frontend end-to-end.',
    icon: 'circle',
  },
  {
    id: 'banco-republica',
    position: 'Power Platform',
    company: 'Banco de la República',
    description:
      'Enterprise workflows and dashboards built on Power Apps, Power Automate and Power BI.',
    technical: 'Automated manual reporting processes end-to-end.',
    icon: 'lines',
  },
  {
    id: 'innlab',
    position: 'API Integrations',
    company: 'INNLAB',
    description: 'WhatsApp Business Cloud API integrations for automated conversational flows.',
    technical: 'Built the conversational automation layer.',
    icon: 'custom',
  },
];
