// Single source of truth for the one-page site.
// Everything here comes from Jasurbek's CV or his own answers — keep it that way:
// if something isn't confirmed, leave it out rather than guessing.

export const PROFILE = {
  name: 'Jasurbek Azizov',
  headline: 'Economics & International Relations student',
  school: 'Webster University, Tashkent',
  location: 'Tashkent, Uzbekistan',
  openTo: 'Open to internships in business analysis, economic research and international organisations',
  email: 'azizovjasur2007@gmail.com',
  linkedin: 'https://linkedin.com/in/jasurbek-azizov07',
  github: 'https://github.com/FireBorn850',
  telegram: 'https://t.me/azizovj0704',
  cv: '/Jasurbek_Azizov_CV.pdf',
  photo: '/images/jasurbek-azizov.jpg',
};

export const INTRO =
  'I study how markets, trade and policy shape the way businesses and countries grow — and I like testing those ideas in practice. I’ve worked in business analysis and in real-time operations, and on the side I build small software products for service businesses.';

export const ABOUT = [
  'I grew up in Bukhara and study a double major in Economics and International Relations at Webster University’s Tashkent campus, with an exchange semester at Webster University Geneva, Switzerland.',
  'My work so far sits where business and numbers meet: researching markets and building Excel-based performance tracking as a business analyst intern, coordinating a team of field drivers in real time as an operations dispatcher, and coaching 50+ students for the IELTS Speaking exam.',
  'Building my own products taught me to look at a business the way an economist and a CFO would: who the customer is, what problem they pay to solve, and whether the numbers work — not just whether the product looks good.',
];

export interface Role {
  title: string;
  org: string;
  place: string;
  period: string;
  points: string[];
}

export const EXPERIENCE: Role[] = [
  {
    title: 'Volunteer – Business Centre',
    org: 'International Federation of Red Cross and Red Crescent Societies (IFRC)',
    place: 'Geneva, Switzerland',
    period: 'Nov 2026 – Dec 2026',
    points: [
      'Volunteered at the Red Cross and Red Crescent Statutory Meetings 2026 (CICG, Geneva), including the IFRC General Assembly and the Council of Delegates.',
      'Supported delegates from National Societies in the Business Centre: printing, documents and logistics; helped with visitor orientation.',
      'Received a Certificate of Recognition signed by the IFRC Secretary General and the ICRC Director-General.',
    ],
  },
  {
    title: 'Founder',
    org: 'Mehrly',
    place: 'Geneva, Switzerland · self-employed',
    period: 'Jul 2026 – Dec 2026',
    points: [
      'Built and launched an AI tool that drafts replies to Google reviews for restaurants (website, AI replies and payments).',
      'Tested demand in Geneva: 27 outreach contacts (visits and emails), 3 interviews with restaurant owners and staff, review data from 9 restaurants.',
      'Built a unit-economics model: 91% margin per client, but LTV/CAC of 0.49x and a value-to-price ratio of 0.37x.',
      'Decided to stop the project based on the data and documented the findings as a business case (see the case study below).',
    ],
  },
  {
    title: 'Business Analyst Intern',
    org: 'JvEdtech Medovation',
    place: 'Remote',
    period: 'May 2026 – Jul 2026',
    points: [
      'Researched 20+ sources on clinical trial data, diagnostic accuracy and healthcare benchmarks to inform strategic business recommendations.',
      'Collected and analysed program data to support Excel-based performance tracking for internal projects and educational initiatives.',
      'Represented the company in stakeholder meetings, contributing to cross-team coordination across EdTech and healthcare product lines.',
      'Designed 10+ marketing fliers and presentations for EdTech and healthcare outreach campaigns.',
    ],
  },
  {
    title: 'Dispatcher / Operations Coordinator',
    org: 'Myle',
    place: 'Tashkent office · drivers in New York (RAM and Barr Transit fleets)',
    period: 'Nov 2025 – Jan 2026',
    points: [
      'Coordinated real-time ride assignments and schedules for a team of 15 drivers in the New York area across two partner fleets (RAM and Barr Transit), working from the Tashkent office.',
      'Combined trips heading in the same direction (double/triple routes) to cut delays and increase trips per driver.',
      'Served as the main point of contact for on-road issues, resolving scheduling conflicts and delays quickly.',
      'Worked daily with a diverse, multilingual driver team (many Spanish-speaking and Asian immigrant drivers).',
    ],
  },
  {
    title: 'English Language Teacher (IELTS Speaking)',
    org: 'Khakimov’s English Learning Center',
    place: 'Bukhara, Uzbekistan · part-time',
    period: 'Jan 2024 – May 2024',
    points: [
      'Helped 50+ students prepare for the IELTS Speaking exam through mock interviews and real exam scenarios.',
      'Gave individual feedback on pronunciation, grammar and fluency, and designed interactive speaking activities.',
    ],
  },
  {
    title: 'Retail Salesperson',
    org: 'Mumtoz Mini Market',
    place: 'Bukhara, Uzbekistan',
    period: 'Mar 2021 – Apr 2022',
    points: ['Served customers every day: handled sales and cash payments, monitored stock levels and restocked shelves.'],
  },
];

export interface ProjectItem {
  name: string;
  tagline: string;
  description: string;
  role: string;
  stack: string;
  status: string;
  url: string;
  urlLabel: string;
  repo?: string;
  image: string;
}

export const PROJECTS: ProjectItem[] = [
  {
    name: 'Mehrly',
    tagline: 'AI replies to Google reviews for restaurants & cafés',
    description:
      'Mehrly drafted a polite, on-brand reply to every Google review in the guest’s language (FR · EN · DE · IT); negative reviews always waited for a human. I built and launched it, then tested demand in Geneva. With 0 paying clients after 27 contacts, I stopped it in December 2026 and wrote up the numbers as a business case.',
    role: 'Founder: idea, product, build, sales and the stop decision',
    stack: 'Python · Django · Gemini AI · Polar payments',
    status: 'Stopped · Dec 2026',
    url: '#case',
    urlLabel: 'Read the case study',
    repo: 'https://github.com/FireBorn850/Auto_Responder',
    image: '/projects/mehrly.jpg',
  },
  {
    name: 'Smart Booking & Scheduling',
    tagline: 'Online booking for barbershops, salons and clinics',
    description:
      'A booking web app where clients pick a service, a staff member and a free time slot, with automatic reminders to reduce no-shows, plus an admin dashboard for the business owner.',
    role: 'Product design and build (AI-assisted development)',
    stack: 'React · TypeScript · Supabase',
    status: 'Live demo',
    url: 'https://barber-shop-booking-six.vercel.app',
    urlLabel: 'Live demo',
    repo: 'https://github.com/FireBorn850/BarberShop-Booking',
    image: '/photo_2026-08-16_13-17-45.jpg',
  },
];

export const CERTIFICATES: Array<{ title: string; issuer: string; date: string; detail?: string; url?: string }> = [
  { title: 'Fundamentals of Programming in Python & Django — 9-month course', issuer: 'Monday Labs Academy, Bukhara', date: 'Completed', detail: 'HTML, CSS, Python, Django', url: '/certificates/monday-python-django.pdf' },
  { title: 'Climate Change Negotiations and Health', issuer: 'UN CC:e-Learn (UNITAR / WHO / UNFCCC)', date: 'Sept 2024' },
  { title: 'Gender Equality and Human Rights in Climate Action and Renewable Energy', issuer: 'UN CC:e-Learn (UNITAR / UN Environment / UN Women)', date: 'Sept 2024' },
  { title: 'IELTS Academic — Overall Band 6.0 (CEFR B2)', issuer: 'British Council', date: 'Sept 2023' },
];

export const SKILLS = [
  'Business & data analysis',
  'Excel modelling (dashboards, ROI analysis)',
  'Market research',
  'Operations coordination',
  'Python / Django / HTML / CSS',
  'Building with AI tools',
];

export const LANGUAGES = [
  { name: 'Uzbek', level: 'Native' },
  { name: 'Tajik', level: 'Native (spoken at home)' },
  { name: 'English', level: 'Advanced (C1)' },
  { name: 'Russian', level: 'Fluent' },
  { name: 'Spanish', level: 'Elementary (A2)' },
  { name: 'French', level: 'Beginner (A1) — learning' },
];

export const ACTIVITIES = [
  {
    title: 'Debate',
    text: 'Represented Webster University as part of a three-person team at an inter-university debate competition hosted by the University of World Economy and Diplomacy in Tashkent.',
  },
  {
    title: 'Chess',
    text: 'Competitive player since school: school champion, winner of inter-school tournaments in Bukhara, with many medals and certificates.',
  },
  {
    title: 'Music',
    text: 'Studied violin (and some piano) at music school and performed violin in concerts — including in Bukhara’s old city alongside my teacher.',
  },
];
