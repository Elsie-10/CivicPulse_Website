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
  imageUrl: string; shortBio: string; bio: string; highlights: string[]; email: string;
  socialLinks: { label: string; url: string; icon: 'portfolio' | 'github' | 'linkedin' | 'email' | 'instagram' }[];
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
    tenure: 'Software Development & AI',
    imageUrl: '/src/assets/images/Elsie.jpeg',
    shortBio: 'A software developer passionate about user-centered solutions, emerging technologies, and meaningful real-world impact.',
    bio: 'I am a Software Developer passionate about leveraging technology to solve real-world problems and create meaningful impact. I enjoy building practical, user-centered solutions, exploring new technologies, and turning ideas into functional products. My interests lie in software engineering, Artificial Intelligence, Machine Learning, and continuous innovation. I am driven by curiosity, creativity, and a desire to keep learning, grow as a developer, and use technology to make everyday life better.',
    highlights: [
      'Software Engineering',
      'Artificial Intelligence & Machine Learning',
      'User-Centered Solutions'
    ],
    email: 'elsieoscarnderi@gmail.com',
    socialLinks: [
      { label: 'Portfolio', url: 'https://resume-theta-mauve.vercel.app/', icon: 'portfolio' },
      { label: 'GitHub', url: 'https://github.com/Elsie-10', icon: 'github' },
      { label: 'LinkedIn', url: 'https://www.linkedin.com/in/elsie-oscar-884807346?utm_source=share_via&utm_content=profile&utm_medium=member_android', icon: 'linkedin' },
      { label: 'Email', url: 'mailto:elsieoscarnderi@gmail.com', icon: 'email' },
      { label: 'Instagram', url: 'https://www.instagram.com/3lsi3_oscar?cnvx=MW5kOWR6dXYwcjR0Nw==', icon: 'instagram' },
    ],
  },
  {
    id: 'dan',
    name: 'Dan Omondi Okoth',
    role: 'Full-Stack Developer & Systems Engineer',
    location: 'Kenya',
    tenure: 'Software, Systems & Networking',
    imageUrl: '/src/assets/images/Dan.png',
    shortBio: 'A full-stack developer and systems engineer interested in building reliable, scalable solutions and understanding how digital systems work.',
    bio: 'Dan Omondi Okoth is a passionate software developer and technology enthusiast with a strong interest in building innovative, reliable, and scalable technology solutions. His technical interests span full-stack software development, systems architecture, computer networking, and cybersecurity, with a focus on using technology to solve practical problems and improve how people interact with digital systems.\n\nHe has experience working with programming languages and frameworks such as Python, JavaScript, C, React, Flask, and the MERN stack. His work involves designing and developing web applications, building backend systems, managing databases, and integrating different technologies to create functional and efficient software solutions.\n\nBeyond software development, Dan has a growing interest in network infrastructure, network routing, systems administration, and information security. He enjoys exploring how computer systems communicate, how networks are structured, and how secure and efficient digital environments can be designed and maintained.\n\nAs a member of NexaLabs, Dan contributes to the planning, architecture, and development of technology-driven projects. He is particularly interested in transforming ideas into practical products, collaborating with other developers, and continuously expanding his technical knowledge to keep pace with the evolving technology landscape.\n\nHe believes in continuous learning, problem-solving, and building technology that delivers meaningful value.',
    highlights: [
      'Full-Stack Development',
      'Systems Architecture & Networking',
      'Cybersecurity & Information Security'
    ],
    email: 'dan.omondi.dev@gmail.com',
    socialLinks: [
      { label: 'LinkedIn', url: 'https://www.linkedin.com/in/dan-okoth/', icon: 'linkedin' },
      { label: 'Email', url: 'mailto:dan.omondi.dev@gmail.com', icon: 'email' },
      { label: 'Instagram', url: 'https://www.instagram.com/cupidvybz/', icon: 'instagram' },
    ],
  },
  {
    id: 'winnea',
    name: 'Winfred Nkatha',
    role: 'Software Engineer',
    location: 'Kenya',
    tenure: 'Software Engineering & Computer Science',
    imageUrl: '/src/assets/images/Winnie.jpeg',
    shortBio: 'A Software Engineer and JKUAT Mathematics & Computer Science student focused on systems that solve real-world problems.',
    bio: 'Software Engineer and Mathematics & Computer Science student at JKUAT, focused on designing software systems that solve real-world problems. Driven by understanding how systems work, from architecture and data flow to implementation, while exploring AI where it creates meaningful impact.\n\nExperienced in building full-stack applications using modern technologies including React, JavaScript, TypeScript, Node.js, Express.js, Django, Python, SQL, PostgreSQL, MongoDB and REST APIs. Skilled in developing frontend interfaces, backend systems, databases, and integrations, with a growing focus on scalable system design, efficient architectures, and intelligent solutions.',
    highlights: [
      'Full-Stack Application Development',
      'Scalable System Design',
      'AI-Driven Solutions'
    ],
    email: 'nkathawinnie94@gmail.com',
    socialLinks: [
      { label: 'Portfolio', url: 'https://winfrednkatha.tech', icon: 'portfolio' },
      { label: 'GitHub', url: 'https://github.com/Winney360', icon: 'github' },
      { label: 'LinkedIn', url: 'https://www.linkedin.com/in/winfred-nkatha', icon: 'linkedin' },
      { label: 'Email', url: 'mailto:nkathawinnie94@gmail.com', icon: 'email' },
      { label: 'Instagram', url: 'https://www.instagram.com/weeh_ni.e/', icon: 'instagram' },
    ],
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
