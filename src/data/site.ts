export interface Entry {
  title: string;
  href?: string;
  /** The link plays a video, so it gets a play icon. */
  video?: boolean;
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
    'Aayusha Odari is a software engineer in Nepal who works with React and Node.js.',
  about:
    'Hi! At work I build React screens and the Node.js services behind them. In my own time I am learning how systems behave when something fails.',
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
        dates: 'Dec 2025 – present',
        points: [
          'Build and maintain dashboard features and the services behind them, including billing screens and a grid view for staff schedules.',
          'Automated a daily check that compares card terminal totals with recorded sales and sends an alert when they do not match.',
          'Helped add AI voice and chat assistants to the product, mainly the setup pages and their APIs.',
        ],
        tools: ['React', 'Node.js', 'Express', 'MySQL', 'Redis', 'Cloudflare Workers'],
      },
      {
        title: 'Software Engineer Intern',
        place: 'Growthzilla Inc., California, US (remote)',
        dates: 'May 2025 – Nov 2025',
        points: [
          'Built pages for no-shows and cancellations, including charging fees to saved cards.',
        ],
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
        title: 'XenoLingo',
        href: 'https://github.com/A-atmos/XenoLingo',
        summary:
          'Helps people learn Indigenous languages such as Newari. Team project, winner of the MBM IdeaX Hackathon.',
        tools: ['Unity', 'C#'],
      },
      {
        title: 'Muse',
        href: 'https://www.youtube.com/watch?v=mObhz98m0iQ',
        video: true,
        summary:
          'A museum guide that recognizes exhibits from photos and answers questions about them. Team project, Fusemachines AI Fellowship.',
        tools: ['Flask', 'React', 'YOLOv8'],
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
    ],
  },
];
