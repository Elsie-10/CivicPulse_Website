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
    id: 'dan', name: 'Dan', role: 'CivicPulse Team', location: 'Kenya', tenure: 'Community infrastructure',
    imageUrl: '/src/assets/images/Dan.png',
    shortBio: 'Working to connect community infrastructure reports with clearer municipal response.',
    clientFocus: 'CivicPulse is designed to support residents, local authorities and civil society with shared, actionable issue information.',
    highlights: ['Community infrastructure reporting', 'Geographic issue mapping', 'Transparent issue tracking'], email: '',
  },
  {
    id: 'elsie', name: 'Elsie', role: 'CivicPulse Team', location: 'Kenya', tenure: 'Community infrastructure',
    imageUrl: '/src/assets/images/Elsie.jpeg',
    shortBio: 'Part of the CivicPulse effort to make civic infrastructure information easier to report, understand and act on.',
    clientFocus: 'The platform brings residents, municipal teams and civil society around a clearer view of local infrastructure needs.',
    highlights: ['Resident-centered reporting', 'Ward-level planning context', 'Public accountability'], email: '',
  },
  {
    id: 'winnea', name: 'Winnea', role: 'CivicPulse Team', location: 'Kenya', tenure: 'Community infrastructure',
    imageUrl: '/src/assets/images/Winnie.jpeg',
    shortBio: 'Contributing to a clearer connection between community infrastructure reports and local response.',
    clientFocus: 'CivicPulse helps residents, local authorities and civil society share useful information about local infrastructure needs.',
    highlights: ['Community reporting', 'Infrastructure issue tracking', 'Local accountability'], email: '',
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
