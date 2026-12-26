export interface Entry {
  title: string;
  href?: string;
  place?: string;
  dates?: string;
  summary?: string;
  points?: string[];
  tools?: string[];
}

export const profile = {
  name: 'Aayusha Odari',
  role: 'Software engineer in Nepal, working remotely',
  description:
    'Software engineer in Nepal working with React, Node.js and TypeScript, and adding AI voice and chat assistants to products.',
  about:
    'I have 1.5 years of experience building software for service businesses with React and Node.js. My work includes payment and billing features, and adding AI voice and chat assistants to the product.',
};

export const links = [
  { label: 'Email', href: 'mailto:ayusaodari@gmail.com' },
  { label: 'GitHub', href: 'https://github.com/ayusao' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/ayusao/' },
  // The PDF leaves out the phone number because this site and its repo are public.
  { label: 'CV (PDF)', href: '/aayusha-odari-cv.pdf' },
];

export const work: Entry[] = [
  {
    title: 'Software Engineer',
    place: 'Growthzilla Inc., California, US (remote)',
    dates: 'May 2025 – present',
    points: [
      'Build and maintain dashboard and backend features, including billing screens, user sessions and a grid view for staff schedules.',
      'Integrated AI voice and chat agents into the dashboard, with the React setup pages and the Node.js APIs behind them.',
      'Developed the first version of a chat assistant for creating SMS and email campaigns with the Claude API.',
      'Automated a daily check that compares card terminal totals with recorded sales and sends an alert when they do not match.',
    ],
    tools: ['React', 'Node.js', 'Express', 'MySQL', 'Redis', 'Cloudflare Workers'],
  },
];

export const projects: Entry[] = [
  {
    title: 'cloudclip',
    summary: 'A clipboard sharing app where people join a room with a code and see shared text in real time.',
    tools: ['React', 'TypeScript', 'WebSockets', 'Durable Objects'],
  },
  {
    title: 'Automated Yoga Assistance',
    summary: 'My major project at college, built in a team of three. It recognizes yoga postures from video and gives corrective feedback, using joint positions with CNN and LSTM models.',
    tools: ['Python', 'PyTorch', 'MediaPipe', 'React'],
  },
];

export const skills = [
  { label: 'Languages', items: ['JavaScript', 'TypeScript', 'Python', 'SQL'] },
  { label: 'Frameworks and libraries', items: ['React', 'Node.js', 'Express', 'PyTorch'] },
  { label: 'Databases', items: ['MySQL', 'Redis', 'SQLite'] },
  {
    label: 'Tools and platforms',
    items: ['Git', 'Linux', 'Cloudflare Workers', 'REST APIs', 'WebSockets', 'MCP'],
  },
];

export const education: Entry[] = [
  {
    title: "Bachelor's in Computer Engineering",
    place: 'Pulchowk Campus, Institute of Engineering, Tribhuvan University',
    dates: '2021 – 2025',
  },
  {
    title: 'AI Fellowship (AI Microdegree)',
    place: 'Fusemachines',
    dates: 'Apr – Oct 2024',
  },
];

export const activities: Entry[] = [
  { title: 'Technical Manager', place: 'Pulchowk Girls', dates: '2023 – 2024' },
  { title: 'React JS Workshop Mentor', place: 'Girls to Code, LOCUS 2024', dates: 'Dec 2023' },
  { title: 'Winning team', place: 'MBM IdeaX Hackathon' },
];
