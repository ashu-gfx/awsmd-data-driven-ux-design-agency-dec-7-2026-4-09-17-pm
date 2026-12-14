export type HeadMode = 'all' | 'experience' | 'ml';

export type KineticWordKey = 'design' | 'development' | 'branding' | 'collaboration';

export interface CapabilityItem {
  id: string;
  index: string;
  title: string;
  summary: string;
  deliverables: string[];
  metric: string;
  metricLabel: string;
  featured?: boolean;
}

export interface CaseStudyItem {
  id: string;
  client: string;
  sector: string;
  year: string;
  headline: string;
  metricValue: string;
  metricContext: string;
  summary: string;
  challenge: string;
  solution: string;
  deliverables: string[];
  accentColor: string;
  patternType: 'waveform' | 'grid' | 'orbit';
}

export interface KineticStateConfig {
  key: KineticWordKey;
  word: string;
  pillLabel: string;
  accentHex: string;
  description: string;
}

export const HEAD_MODES: { id: HeadMode; label: string; stat: string; caption: string }[] = [
  {
    id: 'experience',
    label: 'Experience Design',
    stat: '70k',
    caption: 'Interactive experiences shipped',
  },
  {
    id: 'ml',
    label: 'Machine Learning',
    stat: '3.4x',
    caption: 'Faster content synthesis',
  },
  {
    id: 'all',
    label: 'All Disciplines',
    stat: '70k',
    caption: 'Magic videos created',
  },
];

export const KINETIC_STATES: KineticStateConfig[] = [
  {
    key: 'design',
    word: 'design',
    pillLabel: 'UI/UX Design',
    accentHex: '#8B5CF6',
    description:
      'Spatial interfaces, real-time design systems, and research-backed product architecture.',
  },
  {
    key: 'development',
    word: 'development',
    pillLabel: 'Development',
    accentHex: '#2563EB',
    description:
      'Production WebGL, Three.js shaders, and high-throughput full-stack engineering.',
  },
  {
    key: 'branding',
    word: 'branding',
    pillLabel: 'Branding',
    accentHex: '#EAB308',
    description:
      'Expressive visual identities, kinetic typography, and cohesive editorial storytelling.',
  },
  {
    key: 'collaboration',
    word: 'collaboration',
    pillLabel: 'Collaboration',
    accentHex: '#E84C22',
    description:
      'Embedded multidisciplinary squads pairing founders directly with principal designers and engineers.',
  },
];

export const CAPABILITIES: CapabilityItem[] = [
  {
    id: 'exp-design',
    index: '01.',
    title: 'Data-Driven Experience Design',
    summary:
      'We transform dense product telemetry and behavioral cohorts into intuitive interfaces, interactive WebGL stages, and frictionless onboarding flows.',
    deliverables: ['Design Systems', '3D WebGL Interfaces', 'Conversion UX'],
    metric: '+142%',
    metricLabel: 'Enterprise demo conversion across client redesigns in 6 months',
    featured: true,
  },
  {
    id: 'ai-automation',
    index: '02.',
    title: 'AI Content & Workflow Automation',
    summary:
      'Custom generative media pipelines, predictive UX personalization, and automated asset orchestration built for high-velocity teams.',
    deliverables: ['Generative Pipelines', 'Model UX', 'Automated QA'],
    metric: '70k+',
    metricLabel: 'Automated video and interactive visual assets deployed',
  },
  {
    id: 'engineering',
    index: '03.',
    title: 'Interactive Three.js & Full-Stack Build',
    summary:
      'GPU-accelerated 3D scenes, GSAP motion choreography, and edge-ready React architectures engineered to hold 60fps across devices.',
    deliverables: ['Three.js & GLSL', 'GSAP Choreography', 'React Architecture'],
    metric: '60fps',
    metricLabel: 'Hardware-accelerated viewport budget across desktop and mobile',
  },
  {
    id: 'branding',
    index: '04.',
    title: 'Brand Identity & Kinetic Systems',
    summary:
      'Distinctive typographic voice, bespoke geometric iconography, and motion-first brand guidelines that stand apart from generic SaaS templates.',
    deliverables: ['Visual Identity', 'Motion Guidelines', 'Editorial Direction'],
    metric: '18',
    metricLabel: 'Category-leading product launches in San Francisco and globally',
  },
];

export const CASE_STUDIES: CaseStudyItem[] = [
  {
    id: 'kinetix-video',
    client: 'Verve Neural Studio',
    sector: 'Generative Media',
    year: '2026',
    headline: 'Volumetric 3D interface driving 70k automated brand videos',
    metricValue: '3.4x',
    metricContext: 'Faster Creative Production Cycle',
    summary:
      'Rebuilt a fragmented studio console into a spatial WebGL canvas paired with real-time timeline automation.',
    challenge:
      'Enterprise creative teams waited 11 days on average to render localized campaign variations due to disconnected tools.',
    solution:
      'We unified the prompting, preview, and batch export flow inside an interactive Three.js workspace with sub-second parameter scrubbing.',
    deliverables: ['Spatial UI Architecture', 'Three.js Preview Engine', 'Design System'],
    accentColor: '#65E33D',
    patternType: 'waveform',
  },
  {
    id: 'meridian-cloud',
    client: 'Meridian Telemetry',
    sector: 'Enterprise Analytics',
    year: '2026',
    headline: 'Telemetry-first onboarding that cut drop-off across 1.2M users',
    metricValue: '-38%',
    metricContext: 'First-Week Onboarding Drop-Off',
    summary:
      'Replaced static setup checklists with adaptive data visualizations and guided inline workflow sandboxes.',
    challenge:
      'Prospective engineering teams abandoned setup before connecting live event streams because value was hidden behind configuration forms.',
    solution:
      'Designed an interactive live-stream preview canvas and streamlined 3-step ingestion flow verified through cohort A/B testing.',
    deliverables: ['Behavioral UX Audit', 'Interactive Data Viz', 'React Component Kit'],
    accentColor: '#8B5CF6',
    patternType: 'grid',
  },
  {
    id: 'forma-robotics',
    client: 'Soco Collaborative Labs',
    sector: 'Design Tooling',
    year: '2025',
    headline: 'Multiplayer kinetic canvas for distributed product squads',
    metricValue: '+142%',
    metricContext: 'Qualified Enterprise Demos in 6 Months',
    summary:
      'Crafted a tactile real-time co-editing showcase and launch site demonstrating multiplayer presence directly in the browser.',
    challenge:
      'Static screenshots failed to communicate the immediacy of live multiplayer typography and vector state sharing.',
    solution:
      'Engineered a GSAP-choreographed interactive hero with live cursor presence, contextual style popovers, and zero-latency mode switching.',
    deliverables: ['Brand Refresh', 'GSAP Motion System', 'Interactive Launch Site'],
    accentColor: '#E84C22',
    patternType: 'orbit',
  },
];
