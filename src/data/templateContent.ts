export interface AppModule {
  id: string;
  index: string;
  title: string;
  summary: string;
  outcome: string;
  imageUrl?: string;
  interactiveSpecs: { label: string; value: string; detail: string }[];
  simulationSteps: { id: string; name: string; duration: string; statusLabel: string; description: string }[];
}

export interface TeamMember {
  id: string; name: string; role: string; location: string; tenure: string;
  imageUrl: string; shortBio: string; clientFocus: string; highlights: string[]; email: string;
}

export interface AchievementItem {
  id: string; category: 'scale' | 'recognition'; metric: string; title: string;
  context: string; year: string; verifier: string;
}

export interface SponsorItem {
  id: string; name: string; tier: string; sector: string; since: string;
  summary: string; jointOutcome: string;
  markType: 'northbridge' | 'helios' | 'kestrel' | 'vanguard' | 'nordic' | 'alderwood';
}

export const BRAND_CONFIG = {
  name: 'CivicPulse',
  logoImageUrl: '/src/assets/images/CivicPulse_Logo.jpeg',
  heroHeadline: 'From community reports to coordinated civic action.',
  heroSubheadline: 'CivicPulse is a community infrastructure intelligence platform designed for Kenya. It turns citizen reports about roads, streetlights, water and waste into mapped, trackable issues that help local authorities plan and respond.',
  primaryCta: 'Explore the Platform',
  secondaryCta: 'How It Works',
  contactEmail: 'elsieoscar06@gmail.com',
};

export const APP_MODULES: AppModule[] = [
  {
    id: 'reporting', index: '01', title: 'Community Reporting Portal',
    summary: 'Residents submit infrastructure concerns with a photo, GPS location, category and description.',
    outcome: 'Structured, location-aware reports ready for review',
    interactiveSpecs: [
      { label: 'Report details', value: '4 inputs', detail: 'Photo, location, category and description' },
      { label: 'Access', value: 'Web + mobile', detail: 'Designed for common devices' },
      { label: 'Coverage', value: 'Civic issues', detail: 'Roads, lighting, water and waste' },
    ],
    simulationSteps: [
      { id: 'capture', name: 'Describe the issue', duration: 'Step 1', statusLabel: 'Issue details', description: 'Choose an infrastructure category and describe what needs attention.' },
      { id: 'locate', name: 'Add location', duration: 'Step 2', statusLabel: 'Georeferenced', description: 'Attach GPS coordinates so the issue can be placed on a ward-level map.' },
      { id: 'submit', name: 'Send report', duration: 'Step 3', statusLabel: 'Ready for review', description: 'Submit a photo and report details for validation and municipal triage.' },
    ],
  },
  {
    id: 'mapping', index: '02', title: 'Interactive GIS Map',
    summary: 'See reported infrastructure issues across ward boundaries and spot clusters that need attention.',
    outcome: 'A shared spatial view for civic planning and prioritization',
    interactiveSpecs: [
      { label: 'Map context', value: 'Ward level', detail: 'View issues by local area' },
      { label: 'Issue signals', value: 'Location + type', detail: 'Understand where problems occur' },
      { label: 'Map data', value: 'OpenStreetMap', detail: 'Geographic basemap' },
    ],
    simulationSteps: [
      { id: 'plot', name: 'Plot reports', duration: 'Step 1', statusLabel: 'Mapped', description: 'Display submitted infrastructure reports at their reported locations.' },
      { id: 'cluster', name: 'Find issue clusters', duration: 'Step 2', statusLabel: 'Grouped', description: 'Group nearby duplicate reports to reveal higher-density problem areas.' },
      { id: 'prioritize', name: 'Review by ward', duration: 'Step 3', statusLabel: 'Prioritized', description: 'Use ward-level patterns to inform maintenance planning and resource allocation.' },
    ],
  },
  {
    id: 'task-tracking', index: '03', title: 'Issue Lifecycle Tracking',
    summary: 'Follow each issue from its initial report through verification, assignment, progress and resolution.',
    outcome: 'Clear status history for residents and response teams',
    interactiveSpecs: [
      { label: 'Lifecycle stages', value: '5 stages', detail: 'Reported through resolved' },
      { label: 'Verification', value: 'Built in', detail: 'Review before assignment' },
      { label: 'Updates', value: 'Status based', detail: 'Follow response progress' },
    ],
    simulationSteps: [
      { id: 'reported', name: 'Reported', duration: 'Stage 1', statusLabel: 'Submitted', description: 'A community member logs an issue with its location and supporting details.' },
      { id: 'verified', name: 'Verified & assigned', duration: 'Stages 2–3', statusLabel: 'Under review', description: 'Teams validate the report and route it to the appropriate maintenance unit.' },
      { id: 'resolved', name: 'Progress & resolution', duration: 'Stages 4–5', statusLabel: 'Track outcome', description: 'Record progress and mark the issue resolved when work is complete.' },
    ],
  },
  {
    id: 'accountability', index: '04', title: 'Public Accountability Dashboard',
    summary: 'Bring response activity and infrastructure trends into view with ward-level performance summaries.',
    outcome: 'Aggregate data to support transparency and oversight',
    interactiveSpecs: [
      { label: 'Response rate', value: 'Metric', detail: 'Track action on reported issues' },
      { label: 'Resolution time', value: 'Metric', detail: 'Review time to resolution' },
      { label: 'Issue trends', value: 'By ward', detail: 'Identify recurring infrastructure needs' },
    ],
    simulationSteps: [
      { id: 'collect', name: 'Collect status data', duration: 'Step 1', statusLabel: 'Aggregated', description: 'Summarize the reports and issue lifecycle activity recorded in the platform.' },
      { id: 'analyze', name: 'Review performance', duration: 'Step 2', statusLabel: 'By ward', description: 'Compare response rates, resolution times and issue patterns across wards.' },
      { id: 'publish', name: 'Share insights', duration: 'Step 3', statusLabel: 'Transparent', description: 'Make aggregate civic infrastructure information available for public oversight.' },
    ],
  },
];


export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: 'elsie',
    name: 'Elsie Oscar',
    role: 'Software Developer',
    location: 'Kenya',
    tenure: 'Software Development & AI Enthusiast',
    imageUrl: '/src/assets/images/Elsie.jpeg',
    shortBio: "I'm Elsie Oscar, a Software Developer passionate about building innovative digital solutions that solve real-world problems. I specialize in web and backend development using Python, JavaScript, React, Next.js, Flask and SQL. I'm also interested in Artificial Intelligence and building smarter, user-friendly applications. I enjoy turning ideas into functional products and collaborating with individuals and businesses to bring their visions to life.",
    clientFocus: 'Building practical, user-focused digital solutions through software development and emerging technologies.',
    highlights: [
      'Web & Backend Development',
      'AI & Intelligent Applications',
      'Custom Software Solutions'
    ],
    email: 'elsieoscar06@gmail.com',
  },
  {
    id: 'dan',
    name: 'Dan',
    role: 'Full-Stack Developer',
    location: 'Kenya',
    tenure: 'Software & Technology',
    imageUrl: '/src/assets/images/Dan.png',
    shortBio: "Dan is an IT student, full-stack developer and technology enthusiast passionate about building practical solutions to real-world problems. His interests span software development, networking, system architecture and cybersecurity. As part of NexaLabs, he focuses on turning ideas into functional technology products, including CivicPulse, a civic infrastructure reporting and community engagement platform. He is driven by innovation, continuous learning and the belief that technology should create meaningful impact.",
    clientFocus: 'Developing practical technology products that address real-world challenges.',
    highlights: [
      'Full-Stack Development',
      'Networking & System Architecture',
      'Cybersecurity'
    ],
    email: 'dan.omondi.dev@gmail.com',
  },
  {
    id: 'winnea',
    name: 'Winnea',
    role: 'Software Engineer',
    location: 'Kenya',
    tenure: 'Software Engineering & Computer Science',
    imageUrl: '/src/assets/images/Winnie.jpeg',
    shortBio: "Winnea is a Software Engineer and Mathematics & Computer Science student at JKUAT, building software systems with a focus on how technology works as a whole. From architecture and data flow to backend services, interfaces and implementation, she designs solutions for real-world problems while exploring AI-driven approaches where they create meaningful impact.",
    clientFocus: 'Designing integrated software systems that combine thoughtful architecture, functionality and meaningful technology.',
    highlights: [
      'Software Architecture',
      'Backend & Interface Development',
      'AI-Driven Solutions'
    ],
    email: 'nkathawinnie94@gmail.com',
  },
];

// Achievement details are intentionally left empty for the CivicPulse team to add.
export const ACHIEVEMENTS: AchievementItem[] = [];

// Stakeholder groups described in the project documentation; no external sponsors are specified.
export const SPONSORS: SponsorItem[] = [
  { id: 'residents', name: 'Urban Residents', tier: 'Community reporters', sector: 'Community', since: 'Core stakeholder', summary: 'Residents submit structured reports about local infrastructure issues and can follow their status.', jointOutcome: 'Clearer visibility into whether an issue is known and being addressed.', markType: 'northbridge' },
  { id: 'authorities', name: 'Local Authorities', tier: 'Response teams', sector: 'Municipal services', since: 'Core stakeholder', summary: 'Municipal and county teams review reports, triage issues and coordinate maintenance work.', jointOutcome: 'Location-aware information to support response planning and resource allocation.', markType: 'helios' },
  { id: 'civil-society', name: 'Civil Society', tier: 'Oversight partners', sector: 'Public accountability', since: 'Core stakeholder', summary: 'Civil society can use aggregate, verifiable issue data to support civic oversight.', jointOutcome: 'More transparent insight into infrastructure needs and response patterns.', markType: 'kestrel' },
];
