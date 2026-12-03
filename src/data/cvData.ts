import { JourneyChapter, FeaturedProject, ArticleWork } from '../types';

/**
 * Single source of truth for identity + brand copy.
 * If the live domain changes, also update index.html, public/sitemap.xml,
 * public/robots.txt and public/llms.txt.
 */
export const SITE_URL = 'https://sakib-007.github.io/';

export const PERSONAL_INFO = {
  name: 'Sakib Hossain',
  subtitle: 'Data · AI · Product',
  role: 'AI Product Lead & Data Analytics Manager',
  employer: 'BRAC',
  tagline: 'I turn messy data into AI products people actually use.',
  location: 'Dhaka, Bangladesh',
  timezone: 'Dhaka · UTC+6',
  github: 'https://github.com/sakib-007',
  linkedin: 'https://www.linkedin.com/in/sakib-hossain-260786212/',
  medium: 'https://medium.com/@sakibhossain_5300',
};

/**
 * Journey copy. Wrap a phrase in **double asterisks** to give it the
 * editorial highlight (rendered as <strong>, not as a fake link).
 */
export const JOURNEY_CHAPTERS: JourneyChapter[] = [
  {
    id: 1,
    year: '2018',
    heading: 'I’ve always liked fixing messy problems.',
    content:
      'I joined **BRAC University** to study Computer Science. I wasn’t sure what I’d build yet. I just knew I wanted to make computers do useful things.',
    links: [],
  },
  {
    id: 2,
    year: '2019',
    heading: 'I learned to explain things and reach people.',
    content:
      'While studying, I taught math to **500+ students** and worked in digital marketing. One taught me to make hard ideas simple; the other taught me what makes people stop and act.',
    links: [],
  },
  {
    id: 3,
    year: '2021',
    heading: 'My first big project failed, and it taught me the most.',
    content:
      'I trained a model to recognize **105,829 spoken Bangla words**, and it got only 41% right. I rebuilt it until it hit **94.53%**, and learned that good results start with good groundwork.',
    links: [],
  },
  {
    id: 4,
    year: '2022',
    heading: 'Then I built things real people used every day.',
    content:
      'At **SSL Wireless** I built systems that handled **10M+ events a day** and a tool that scored merchants automatically, **cutting approval time by 65%**.',
    links: [],
  },
  {
    id: 5,
    year: '2023',
    heading: 'I tested myself against the best.',
    content:
      'My team placed **Top 20 of 1,000+ teams in Robi Datathon 3.0** and won the **Beyond Today Champion & Oracle award**.',
    links: [],
  },
  {
    id: 6,
    year: '2024',
    heading: 'Then I worked at scale.',
    content:
      'At **Grameenphone** I helped explain how **80M+ people** use their phones, from the day they join to the day they leave, and made the heaviest reports **run 40% faster**.',
    links: [],
  },
  {
    id: 7,
    year: 'Now',
    heading: 'Now I’m building something that matters to families.',
    content:
      'I lead AI product at **BRAC**. Our tools help community health workers do in **12–18 seconds** what used to take 4–5 minutes, and a reporting product I built fills in the paperwork automatically.',
    links: [],
  },
];

export const QUERYCOURIER_URL = 'https://github.com/sakib-007/QueryCourier-';

export const FEATURED_PROJECTS: FeaturedProject[] = [
  {
    id: 'query-courier',
    title: 'QueryCourier',
    organization: 'Open source',
    metric: 'SQL in → Excel, PDF & email out, on a schedule',
    period: '2026',
    description:
      'Every Monday someone exports a CSV, pastes it into a spreadsheet and emails it around. QueryCourier does that for you: write the SQL once, and it delivers formatted Excel and PDF reports to the right inbox on schedule.',
    link: QUERYCOURIER_URL,
    tags: ['SQL automation', 'Excel & PDF reports', 'Scheduled delivery'],
    videoUrl: './media/querycourier-demo.mp4',
    posterUrl: './media/querycourier-demo-poster.jpg',
  },
];

export const ABOUT_ME_DATA = {
  sectionTitle: 'About',
  subtitle: 'Data analyst turned AI product lead.',
  careerParagraph:
    'I’m the Manager of Data Analytics at BRAC, where I lead AI products for community health. Before that I was a Data Analyst at Grameenphone, Bangladesh’s largest telco, and an Associate Data Scientist at SSL Wireless in fintech.',
  educationParagraph:
    'I hold a B.Sc. in Computer Science and Engineering from BRAC University in Dhaka. I write about machine learning on LinkedIn and Medium, and I build open-source tools for analysts.',
  focus: ['AI product strategy', 'Health-tech', 'Data engineering', 'Analytics at scale', 'Machine learning'],
  openSource: {
    sectionTitle: 'Open source',
    name: 'QueryCourier',
    url: QUERYCOURIER_URL,
    description:
      'Write the SQL once; get formatted Excel and PDF reports delivered by email on a schedule. Built for analysts tired of the Monday-morning export.',
  },
};

export const SELECTED_WORKS_DATA: ArticleWork[] = [
  {
    id: 'h2g2-net',
    platform: 'LinkedIn',
    yearOrType: '2024',
    title: 'Understanding Graph Structures: the H2G2-Net Model',
    description:
      'A breakdown of heterogeneous graph neural networks and how H2G2-Net represents complex, interconnected data.',
    link: 'https://www.linkedin.com/pulse/understanding-graph-structures-h2g2-net-model-sakib-hossain-uhl4c/',
  },
  {
    id: 'similarities-embeddings',
    platform: 'LinkedIn',
    yearOrType: '2024',
    title: 'How Machines Learn to See Similarities',
    description:
      'Metric learning, vector embeddings, and the math behind how neural networks detect patterns.',
    link: 'https://www.linkedin.com/pulse/how-machines-learn-see-similarities-sakib-hossain-b9i6c/',
  },
  {
    id: 'nn-accuracy-strategies',
    platform: 'Medium',
    yearOrType: '2023',
    title: 'Strategies for Increasing Accuracy in Neural Networks',
    description:
      'Practical techniques (regularization, preprocessing and architecture choices) that make models converge better.',
    link: 'https://medium.com/@sakibhossain_5300/strategies-and-techniques-for-increasing-accuracy-in-neural-networks-e5fcdc9e5169',
  },
  {
    id: 'query-courier-repo',
    platform: 'GitHub',
    yearOrType: 'Open source',
    title: 'QueryCourier',
    description:
      'SQL in, formatted Excel and PDF reports out, delivered by email on a schedule.',
    link: QUERYCOURIER_URL,
  },
];
