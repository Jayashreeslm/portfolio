export interface MilestoneItem {
  id: string;
  index: string;
  category: 'Internship' | 'Hackathon' | 'Award' | 'Symposium' | 'Competition';
  title: string;
  organization: string;
  location: string;
  timeframe: string;
  metricLabel: string;
  summary: string;
  highlights: string[];
  visualTheme: 'cyber' | 'hackathon' | 'award' | 'coders' | 'symposium';
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  date: string;
  detail: string;
}

export const RESUME_PROFILE = {
  name: 'Jayashree S',
  headline: 'B.E. Computer Science and Engineering Student',
  subHeadline: 'AI & Technology Enthusiast',
  location: 'Salem, Tamil Nadu, India',
  phone: '7845695830',
  email: 'jaya2007slm@gmail.com',
  linkedinLabel: 'linkedin.com/in/jayashree-s-0417a1395',
  linkedinUrl: 'https://www.linkedin.com/in/jayashree-s-0417a1395',
  githubLabel: 'github.com/Jayashreeslm',
  githubUrl: 'https://github.com/Jayashreeslm',
  resumePdfUrl: '/assets/aistudio/Jayashree_S_Resume_5f7b30c1.pdf',
  portraits: {
    primary: '/assets/aistudio/jaya_c0c259e4.jpeg',
    overhead: '/assets/aistudio/WhatsApp_Image_2026-12-04_at_7.53.44_PM_44ebcf42.jpeg',
    profile: '/assets/aistudio/WhatsApp_Image_2026-12-04_at_7.53.45_PM_9fdbc106.jpeg',
  },
  summary:
    'Computer Science and Engineering student at Knowledge Institute of Technology with active participation in technical events, paper presentations, hackathons, and technology-focused learning programs. Interested in artificial intelligence, website development using AI tools, and Python programming. Demonstrated participation in national-level technical events and an AI-focused virtual internship in Cyber Security.',
  education: {
    degree: 'B.E. Computer Science and Engineering',
    institution: 'Knowledge Institute of Technology',
    city: 'Salem, Tamil Nadu',
    period: '2025 – 2029',
    cgpa: '8.8',
  },
  skills: {
    programming: ['Python'],
    webDevelopment: ['Creating websites using AI tools', 'Interactive Web Experiences', 'Responsive Frontend Design'],
    interests: [
      'Artificial Intelligence',
      'Web Development',
      'Cyber Security',
      'Emerging Technologies',
    ],
  },
  languages: ['Tamil', 'English'],
  heroMetrics: [
    { value: '8.8', label: 'B.E. CSE Academic CGPA' },
    { value: '120 hrs', label: 'AI Cyber Security Internship' },
    { value: '36 hrs', label: 'National Hackathon Sprint' },
    { value: '05', label: 'Verified Certifications' },
  ],
};

export const MILESTONES: MilestoneItem[] = [
  {
    id: 'ai-cybersecurity-internship',
    index: '01',
    category: 'Internship',
    title: 'AI Virtual Internship in Cyber Security with AI',
    organization: 'The AI School / ICT Academy',
    location: 'Virtual Program',
    timeframe: 'Jun 2026 – Jul 2026',
    metricLabel: '120-Hour Intensive',
    summary:
      'Successfully completed a 120-hour AI Virtual Internship in Cyber Security with AI, conducted from 10 June 2026 to 13 July 2026.',
    highlights: [
      'Applied artificial intelligence techniques to foundational cyber security workflows and threat analysis.',
      'Completed structured hands-on modules across 120 hours of guided virtual training.',
      'Awarded official completion certification by The AI School and ICT Academy.',
    ],
    visualTheme: 'cyber',
  },
  {
    id: 'yuva-megathon-26',
    index: '02',
    category: 'Hackathon',
    title: "Yuva Megathon '26",
    organization: 'SRM Institute of Science and Technology',
    location: 'Tiruchirappalli',
    timeframe: 'Sep 2026',
    metricLabel: '36-Hour National Level',
    summary:
      'Participated in a 36-hour national-level hackathon, collaborating rapidly from concept validation to working prototype.',
    highlights: [
      'Competed in a 36-hour continuous engineering sprint against national collegiate teams.',
      'Designed and structured technical solutions leveraging AI-assisted web development tools.',
      'Earned Certificate of Participation from SRM Institute of Science and Technology.',
    ],
    visualTheme: 'hackathon',
  },
  {
    id: 'kalam-young-achiever',
    index: '03',
    category: 'Award',
    title: 'Dr. Kalam Young Achiever Award 2026',
    organization: 'World Youth Federation',
    location: 'National Recognition',
    timeframe: 'Sep 2026',
    metricLabel: 'Engineering Aptitude',
    summary:
      'Received a Certificate of Participant for a project demonstrating a strong aptitude for engineering and applied problem-solving.',
    highlights: [
      'Showcased an engineering project focused on practical, emerging-technology solutions.',
      'Recognized by World Youth Federation under the Dr. Kalam Young Achiever Award 2026 program.',
      'Demonstrated initiative in bridging academic computer science concepts with real-world impact.',
    ],
    visualTheme: 'award',
  },
  {
    id: 'campus-coders-league',
    index: '04',
    category: 'Competition',
    title: 'Campus Coders League (CCL 2.0)',
    organization: 'Knowledge Institute of Technology',
    location: 'Salem · Dept. of CSE',
    timeframe: 'Sep 2026',
    metricLabel: 'Competitive Coding',
    summary:
      'Participated in the Campus Coders League organized by the Department of Computer Science and Engineering.',
    highlights: [
      'Tackled algorithmic and Python programming challenges under timed competition constraints.',
      'Collaborated within the Knowledge Institute of Technology CSE engineering cohort.',
      'Awarded official Certificate of Participation for active competitive engagement.',
    ],
    visualTheme: 'coders',
  },
  {
    id: 'electric-intelligenz-2k26',
    index: '05',
    category: 'Symposium',
    title: 'Electric Intelligenz 2K26',
    organization: 'Mahendra Engineering College',
    location: 'Technical Symposium',
    timeframe: 'Mar 2026',
    metricLabel: 'Paper Presentation',
    summary:
      'Participated in the paper presentation event conducted as part of the Electric Intelligenz 2K26 technical symposium.',
    highlights: [
      'Authored and presented technical research concepts before an academic symposium panel.',
      'Communicated complex emerging-technology themes with clarity and structured analysis.',
      'Earned Paper Presentation Participation Certificate from Mahendra Engineering College.',
    ],
    visualTheme: 'symposium',
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'cert-ai-cyber',
    title: 'AI Virtual Internship in Cyber Security with AI — 120 hours',
    issuer: 'The AI School / ICT Academy',
    date: 'Jul 2026',
    detail: '120-hour intensive training conducted from 10 June 2026 to 13 July 2026.',
  },
  {
    id: 'cert-kalam',
    title: 'Dr. Kalam Young Achiever Award 2026 — Certificate of Participant',
    issuer: 'World Youth Federation',
    date: 'Sep 2026',
    detail: 'Awarded for a project demonstrating an aptitude for engineering.',
  },
  {
    id: 'cert-ccl',
    title: 'Campus Coders League (CCL 2.0) — Certificate of Participation',
    issuer: 'Knowledge Institute of Technology (Dept. of CSE)',
    date: 'Sep 2026',
    detail: 'Departmental coding league recognizing problem-solving and programming engagement.',
  },
  {
    id: 'cert-yuva',
    title: "Yuva Megathon '26 — Certificate of Participation",
    issuer: 'SRM Institute of Science and Technology, Tiruchirappalli',
    date: 'Sep 2026',
    detail: '36-hour national-level hackathon participation.',
  },
  {
    id: 'cert-electric',
    title: 'Electric Intelligenz 2K26 — Paper Presentation Participation Certificate',
    issuer: 'Mahendra Engineering College',
    date: 'Mar 2026',
    detail: 'Technical symposium paper presentation event.',
  },
];
