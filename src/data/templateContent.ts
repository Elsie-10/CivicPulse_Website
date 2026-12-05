export interface AppModule {
  id: string;
  index: string;
  title: string;
  summary: string;
  outcome: string;
  imageUrl?: string;
  interactiveSpecs: {
    label: string;
    value: string;
    detail: string;
  }[];
  simulationSteps: {
    id: string;
    name: string;
    duration: string;
    statusLabel: string;
    description: string;
  }[];
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  location: string;
  tenure: string;
  imageUrl: string;
  shortBio: string;
  clientFocus: string;
  highlights: string[];
  email: string;
}

export interface AchievementItem {
  id: string;
  category: 'scale' | 'recognition';
  metric: string;
  title: string;
  context: string;
  year: string;
  verifier: string;
}

export interface SponsorItem {
  id: string;
  name: string;
  tier: string;
  sector: string;
  since: string;
  summary: string;
  jointOutcome: string;
  markType: 'northbridge' | 'helios' | 'kestrel' | 'vanguard' | 'nordic' | 'alderwood';
}

export const BRAND_CONFIG = {
  name: 'Meridian',
  // Set this to your local image path (e.g. '/logo.png' or '/src/assets/logo.png') to wrap your logo image in the interactive 3D stage
  logoImageUrl: '/src/assets/images/CivicPulse_Logo.jpeg' as string,
  heroHeadline: 'Precision software built for teams that ship at scale.',
  heroSubheadline:
    'An interactive product showcase template. Explore how our application orchestrates complex workflows, inspect real performance milestones, meet the three founders behind the platform, and see the sponsors backing our roadmap.',
  primaryCta: 'Explore Application',
  secondaryCta: 'Meet the Team',
  contactEmail: 'hello@meridian-template.example',
};

export const APP_MODULES: AppModule[] = [
  {
    id: 'workflow-engine',
    index: '01',
    title: 'Spatial Workflow Engine',
    summary:
      'Visual pipeline orchestration that turns multi-stage engineering approvals into predictable, auditable runs.',
    outcome: 'Cuts handoff delays by 46% across distributed product teams',
    imageUrl: '/src/assets/images/app_studio_context_1796456596533.jpg',
    interactiveSpecs: [
      { label: 'Median Sync', value: '180 ms', detail: 'Global edge state propagation' },
      { label: 'Audit Trail', value: '100%', detail: 'Immutable step-level signatures' },
      { label: 'Concurrent Runs', value: '12,400', detail: 'Isolated execution sandboxes' },
    ],
    simulationSteps: [
      {
        id: 'ingest',
        name: 'Schema Ingest',
        duration: '42 ms',
        statusLabel: 'Validated',
        description:
          'Parses incoming product specs, geometry assets, and version tags without blocking active collaborators.',
      },
      {
        id: 'verify',
        name: 'Automated Gate',
        duration: '95 ms',
        statusLabel: 'Verified',
        description:
          'Runs deterministic constraint checks against client SLAs and flags regressions before review.',
      },
      {
        id: 'publish',
        name: 'Client Snapshot',
        duration: '43 ms',
        statusLabel: 'Ready',
        description:
          'Generates a shareable interactive build link with inline annotation threads for stakeholders.',
      },
    ],
  },
  {
    id: 'collaboration',
    index: '02',
    title: 'Role-Aware Collaboration',
    summary:
      'Keep architects, engineers, and external clients aligned inside one workspace with clear boundaries on who can approve or edit.',
    outcome: 'Eliminates scattered email threads and version conflicts',
    interactiveSpecs: [
      { label: 'Role Presets', value: '3 Tiers', detail: 'Architect, Contributor, Client' },
      { label: 'Review Latency', value: '< 2 hrs', detail: 'Average client sign-off window' },
      { label: 'History Depth', value: '365 days', detail: 'Full state rewind & diff view' },
    ],
    simulationSteps: [
      {
        id: 'architect',
        name: 'Architect View',
        duration: 'Full Access',
        statusLabel: 'Read & Write',
        description:
          'Configure system topology, lock baseline specifications, and assign review checkpoints.',
      },
      {
        id: 'engineer',
        name: 'Engineer View',
        duration: 'Branch Safe',
        statusLabel: 'Propose Changes',
        description:
          'Iterate on implementation modules, run live benchmarks, and submit release candidates.',
      },
      {
        id: 'client',
        name: 'Client Portal View',
        duration: 'Curated',
        statusLabel: 'Approve & Comment',
        description:
          'Inspect deliverables in plain language, test interactive prototypes, and sign off on milestones.',
      },
    ],
  },
  {
    id: 'telemetry-checks',
    index: '03',
    title: 'Deterministic Quality Checks',
    summary:
      'Continuous verification baked into every release cycle so teams catch edge cases before customers ever see them.',
    outcome: '99.98% production uptime maintained across 14 global regions',
    interactiveSpecs: [
      { label: 'Check Coverage', value: '98.4%', detail: 'Critical user journeys covered' },
      { label: 'False Positives', value: '< 0.2%', detail: 'Calibrated deterministic assertions' },
      { label: 'Recovery Window', value: '14 sec', detail: 'Automated rollback threshold' },
    ],
    simulationSteps: [
      {
        id: 'contrast',
        name: 'Accessibility & Contrast',
        duration: '18 ms',
        statusLabel: 'WCAG AA Pass',
        description:
          'Verifies typography scale, keyboard focus order, and contrast ratios on every build.',
      },
      {
        id: 'latency',
        name: 'Response Budget',
        duration: '64 ms',
        statusLabel: 'Within 200 ms',
        description:
          'Benchmarks interactive frame timing and state transitions across desktop and mobile viewports.',
      },
      {
        id: 'security',
        name: 'Zero-Secret Scan',
        duration: '31 ms',
        statusLabel: 'Clean',
        description:
          'Confirms environment tokens remain isolated server-side with strict access policies enforced.',
      },
    ],
  },
  {
    id: 'client-delivery',
    index: '04',
    title: 'Client Delivery Portal',
    summary:
      'Give prospective and active clients a transparent window into project velocity, milestones, and sponsor-backed infrastructure.',
    outcome: '2.4x faster client onboarding from discovery to live launch',
    interactiveSpecs: [
      { label: 'Time to Launch', value: '14 days', detail: 'Median onboarding turnaround' },
      { label: 'Client Retention', value: '96%', detail: 'Annual enterprise renewal rate' },
      { label: 'Regions Served', value: '14', detail: 'North America, Europe & APAC' },
    ],
    simulationSteps: [
      {
        id: 'discovery',
        name: 'Scope Alignment',
        duration: 'Day 1–3',
        statusLabel: 'Locked',
        description:
          'Map business outcomes, technical constraints, and deliverable checkpoints with our three leads.',
      },
      {
        id: 'build',
        name: 'Interactive Staging',
        duration: 'Day 4–10',
        statusLabel: 'Live Preview',
        description:
          'Clients interact directly with staging builds, testing workflows with real domain data.',
      },
      {
        id: 'handover',
        name: 'Production Handover',
        duration: 'Day 11–14',
        statusLabel: 'Deployed',
        description:
          'Full source documentation, team training sessions, and ongoing SLA monitoring enabled.',
      },
    ],
  },
];

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: 'elena-rostova',
    name: 'Elena Rostova',
    role: 'Co-Founder & Chief Architect',
    location: 'Zurich',
    tenure: '12 yrs systems architecture',
    imageUrl: '/src/assets/images/team_elena_rostova_1796456594549.jpg',
    shortBio:
      'Designs the core workflow engine and distributed state layer. Previously led platform reliability for European fintech clearing systems.',
    clientFocus:
      'Partners directly with client CTOs during discovery to architect resilient, zero-downtime migration plans and security compliance.',
    highlights: [
      'Architected 14-region active-active sync topology',
      'Lead author on ISO/IEC 27001 certification framework',
      'Advises enterprise engineering teams on modular scaling',
    ],
    email: 'elena@meridian-template.example',
  },
  {
    id: 'marcus-chen',
    name: 'Marcus Chen',
    role: 'Co-Founder & Head of Engineering',
    location: 'San Francisco',
    tenure: '10 yrs product & WebGL',
    imageUrl: '/src/assets/images/team_marcus_chen_1796456596098.jpg',
    shortBio:
      'Leads application engineering and real-time 3D visualization. Focused on keeping complex interfaces responsive under heavy workloads.',
    clientFocus:
      'Works side-by-side with client product teams to craft interactive workflows, sub-200ms UI responsiveness, and accessible frontends.',
    highlights: [
      'Built custom WebGL & spatial canvas rendering pipeline',
      'Reduced median bundle payload by 58% in 2026 release',
      'Maintains open-source TypeScript geometry utilities',
    ],
    email: 'marcus@meridian-template.example',
  },
  {
    id: 'david-okafor',
    name: 'David Okafor',
    role: 'Director of Client Strategy',
    location: 'London',
    tenure: '11 yrs enterprise delivery',
    imageUrl: '/src/assets/images/team_david_okafor_1796456595169.jpg',
    shortBio:
      'Guides organizations from initial evaluation through production launch, ensuring measurable business ROI and sponsor alignment.',
    clientFocus:
      'Serves as primary executive point of contact for new clients—translating operational goals into concrete 14-day launch roadmaps.',
    highlights: [
      '96% annual retention across 60+ enterprise deployments',
      'Structured strategic co-development programs with 6 sponsors',
      'Hosts quarterly executive architecture briefings',
    ],
    email: 'david@meridian-template.example',
  },
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    id: 'uptime',
    category: 'scale',
    metric: '99.98%',
    title: 'Verified Production Uptime',
    context: 'Sustained across 14 global availability zones over the trailing 12 months with automated failover.',
    year: '2026',
    verifier: 'Independent SLA Audit',
  },
  {
    id: 'workspaces',
    category: 'scale',
    metric: '42,000+',
    title: 'Active Team Workspaces',
    context: 'Engineering, design, and operations teams running daily approval pipelines on the platform.',
    year: '2026',
    verifier: 'Platform Telemetry',
  },
  {
    id: 'latency',
    category: 'scale',
    metric: '180 ms',
    title: 'Median Global State Sync',
    context: 'End-to-end propagation latency between distributed contributors across North America, Europe, and APAC.',
    year: '2026',
    verifier: 'Edge Benchmark Suite',
  },
  {
    id: 'red-dot',
    category: 'recognition',
    metric: 'Honoree',
    title: 'Red Dot Interface Design Award',
    context: 'Recognized for clarity in spatial workflow visualization and zero-clutter operator ergonomics.',
    year: '2026',
    verifier: 'Red Dot Jury',
  },
  {
    id: 'iso-27001',
    category: 'recognition',
    metric: 'ISO 27001',
    title: 'Security & Compliance Certification',
    context: 'Full attestation covering encrypted storage, role-based access controls, and continuous vulnerability auditing.',
    year: '2025',
    verifier: 'BSI Assurance',
  },
  {
    id: 'series-a',
    category: 'recognition',
    metric: '$18M',
    title: 'Series A Institutional Backing',
    context: 'Led by Northbridge Ventures with participation from strategic infrastructure sponsors to expand edge compute.',
    year: '2025',
    verifier: 'Public Filing',
  },
];

export const SPONSORS: SponsorItem[] = [
  {
    id: 'northbridge',
    name: 'Northbridge Ventures',
    tier: 'Lead Institutional Sponsor',
    sector: 'Enterprise Capital',
    since: 'Partner since 2024',
    summary:
      'Backs foundational software infrastructure companies from seed to global commercial expansion.',
    jointOutcome: 'Funded 14-region global edge rollout and enterprise customer advisory council.',
    markType: 'northbridge',
  },
  {
    id: 'helios',
    name: 'Helios Cloud',
    tier: 'Infrastructure Sponsor',
    sector: 'Compute & Edge Network',
    since: 'Partner since 2024',
    summary:
      'Provides low-latency bare-metal compute clusters powering Meridian real-time synchronization.',
    jointOutcome: 'Co-engineered regional failover routing cutting cross-continent sync time by 34%.',
    markType: 'helios',
  },
  {
    id: 'kestrel',
    name: 'Kestrel Security Labs',
    tier: 'Security Audit Sponsor',
    sector: 'Zero-Trust Verification',
    since: 'Partner since 2025',
    summary:
      'Conducts continuous cryptographic verification and quarterly penetration testing across all client portals.',
    jointOutcome: 'Zero critical findings across 4 consecutive external compliance audits.',
    markType: 'kestrel',
  },
  {
    id: 'vanguard',
    name: 'Vanguard Design Council',
    tier: 'Research Sponsor',
    sector: 'Human-Computer Interaction',
    since: 'Partner since 2025',
    summary:
      'Supports accessibility research and usability benchmarking across complex data-dense applications.',
    jointOutcome: 'Published open WCAG AA verification benchmarks adopted by 120+ product teams.',
    markType: 'vanguard',
  },
  {
    id: 'nordic-grid',
    name: 'Nordic Grid Compute',
    tier: 'Sustainability Sponsor',
    sector: 'Renewable Data Centers',
    since: 'Partner since 2025',
    summary:
      'Supplies 100% hydro-powered European compute capacity for batch processing and archive storage.',
    jointOutcome: 'Reduced workload carbon intensity by 72% across all EU workspace deployments.',
    markType: 'nordic',
  },
  {
    id: 'alderwood',
    name: 'Alderwood Foundry',
    tier: 'Ecosystem Sponsor',
    sector: 'Developer Tooling',
    since: 'Partner since 2026',
    summary:
      'Co-sponsors open TypeScript SDK grants and annual architecture summits for client engineering leads.',
    jointOutcome: 'Launched 8 open-source integration connectors with 15,000+ weekly downloads.',
    markType: 'alderwood',
  },
];
