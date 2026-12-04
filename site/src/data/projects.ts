export type ProjectCategory = 'technical' | 'initiative';

export type Project = {
  title: string;
  tagline: string;
  notes: string[];
  category: ProjectCategory;
  href?: string;
  artifacts?: { label: string; href: string }[];
  tags?: string[];
};

export const projects: Project[] = [
  {
    title: 'LUMINAL',
    tagline: 'home automation and scheduled workflows',
    category: 'technical',
    href: 'https://github.com/pjmarz/LUMINAL',
    notes: [
      'Home Assistant runs household automations and Bilbo, a voice assistant powered by OpenAI',
      'Matter Server connects Home Assistant to Matter devices',
      'n8n schedules Plex maintenance requests and reports the servers’ responses to Discord',
    ],
  },
  {
    title: 'HELIOS',
    tagline: 'self-hosted media delivery for the household',
    category: 'technical',
    href: 'https://github.com/pjmarz/HELIOS',
    notes: [
      'a dedicated Proxmox VM with GPU passthrough running Plex at its center, wrapped in the *arr stack (Radarr, Sonarr, Prowlarr, Bazarr), SABnzbd, and Seerr for automated acquisition',
      'Portainer, Homarr, and Tautulli handle container management, the dashboard, and viewing analytics',
    ],
  },
  {
    title: 'Project Lazarus',
    tagline: 'service desk enablement and SME program redesign',
    category: 'initiative',
    notes: [
      'redesigned an internal SME program at PPG to improve onboarding, role clarity, and long-term analyst development',
      'introduced structured SME curriculums, mentor assignments, and recurring team time to reduce knowledge silos and improve communication flow',
      'built a phased rollout plan focused on sustainable adoption, review cycles, and continuity beyond the original project owner',
    ],
    tags: ['program design', 'enablement', 'onboarding', 'operations'],
    artifacts: [
      { label: 'overview pdf', href: '/artifacts/initiatives/project-lazarus/project-lazarus-overview.pdf' },
      { label: 'presentation deck', href: '/artifacts/initiatives/project-lazarus/project-lazarus-presentation-deck.pdf' },
    ],
  },
  {
    title: 'The Prometheus Initiative',
    tagline: 'gamified sales enablement program for Geek Squad',
    category: 'initiative',
    notes: [
      'created a monthly points-based incentive system to increase service-plan attachment, sales consistency, and agent engagement',
      'designed the full operating model, including scoring rules, rewards, rollout stages, and lightweight reporting through OneDrive tooling',
      'paired the program with branding, presentations, and adoption materials to make the system memorable, usable, and easy to champion internally',
    ],
    tags: ['sales ops', 'change management', 'gamification', 'program leadership'],
    artifacts: [
      { label: 'overview pdf', href: '/artifacts/initiatives/prometheus-initiative/prometheus-initiative-overview.pdf' },
      { label: 'presentation deck', href: '/artifacts/initiatives/prometheus-initiative/prometheus-initiative-presentation-deck.pdf' },
    ],
  },
];
