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
    'Aayusha Odari is a software engineer in Nepal who works with React, Node.js and AI assistants.',
  about:
    'Hi! At work I build React screens and the Node.js services behind them. Lately, much of that is AI voice and chat assistants. In my own time I am learning how systems behave when something fails.',
};

export const links = [
  { label: 'Email', href: 'mailto:ayusaodari@gmail.com' },
  // The PDF leaves out the phone number because this site and its repo are public.
  { label: 'CV', href: '/aayusha-odari-cv.pdf' },
  { label: 'GitHub', href: 'https://github.com/ayusao' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/ayusao/' },
];

export interface SectionData {
  id: string;
  heading: string;
  entries: Entry[];
  /** Puts title and place on one line. */
  compact?: boolean;
}

export const sections: SectionData[] = [
  {
    id: 'work',
    heading: 'Work',
    entries: [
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
    ],
  },
  {
    id: 'projects',
    heading: 'Projects',
    entries: [
      {
        title: 'Automated Yoga Assistance',
        summary:
          'Recognizes yoga postures from video and gives corrective feedback. College major project, team of three.',
        tools: ['Python', 'PyTorch', 'MediaPipe', 'React'],
      },
      {
        title: 'Chitragama',
        href: 'https://github.com/AagabBhattarai/chitragama',
        summary: 'Builds a sparse 3D point cloud from ordinary photos. Team of three.',
        tools: ['Python', 'Computer vision'],
      },
      {
        title: 'Vizuo',
        href: 'https://github.com/Mavis021/VIZUO',
        summary: 'Shows how sorting and searching algorithms work, step by step. Team project.',
        tools: ['JavaScript', 'HTML', 'CSS'],
      },
      {
        title: 'ShiroVerse',
        href: 'https://github.com/ayusao/shiroVerse-0.2',
        summary: 'A small 2D game with a maze, a river crossing and a breakout level. Made by two of us.',
        tools: ['C++', 'OpenGL'],
      },
    ],
  },
  {
    id: 'education',
    heading: 'Education',
    entries: [
      {
        title: "Bachelor's in Computer Engineering",
        place: 'Pulchowk Campus, Tribhuvan University',
        dates: '2021 – 2025',
      },
      { title: 'AI Fellowship (AI Microdegree)', place: 'Fusemachines', dates: '2024' },
    ],
  },
  {
    id: 'activities',
    heading: 'Activities',
    compact: true,
    entries: [
      { title: 'Technical Manager', place: 'Pulchowk Girls', dates: '2023 – 2024' },
      { title: 'React workshop mentor', place: 'Girls to Code, LOCUS 2024', dates: '2023' },
      { title: 'Winning team', place: 'MBM IdeaX Hackathon' },
    ],
  },
];
