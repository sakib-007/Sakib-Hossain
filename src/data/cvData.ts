import { JourneyChapter, FeaturedProject, ArticleWork } from '../types';

export const PERSONAL_INFO = {
  name: "SAKIB HOSSAIN",
  subtitle: "data, ai & product",
  role: "Lead AI Product & Data Automation",
  location: "Dhaka, Bangladesh",
  github: "https://github.com/sakib-007",
  linkedin: "https://www.linkedin.com/in/sakib-hossain-260786212/",
  arxiv: "https://arxiv.org/abs/1804.03209",
};

export const JOURNEY_CHAPTERS: JourneyChapter[] = [
  {
    id: 1,
    year: "2018",
    heading: "I’ve always liked fixing messy problems.",
    content: "In 2018, I joined BRAC University to study Computer Science. I wasn’t sure what I’d build yet. I just knew I wanted to make computers do useful things.",
    links: [],
    highlight: "Computer Science @ BRAC University"
  },
  {
    id: 2,
    year: "2019-2020",
    heading: "I learned to explain things and reach people.",
    content: "While studying, I taught math to 500+ students and worked in digital marketing. One taught me to make hard ideas simple, the other taught me what makes people stop and act.",
    links: [],
    highlight: "500+ Students & Digital Growth"
  },
  {
    id: 3,
    year: "2021",
    heading: "My first big project failed, and it taught me the most.",
    content: "In 2021, I trained a computer to recognize 105,829 spoken words, and it got only 41% right. I rebuilt it until it hit 94.53%, and learned that good results start with good groundwork.",
    links: [],
    highlight: "Bengali Speech AI (41% → 94.53%)"
  },
  {
    id: 4,
    year: "2022",
    heading: "Then I built things that real people used every day.",
    content: "In 2022, I joined SSL Wireless. I built systems that handled 10M+ events a day and a tool that scored merchants automatically, cutting approval time by 65%.",
    links: [],
    highlight: "Fintech Systems · 10M+ Daily Events"
  },
  {
    id: 5,
    year: "2023",
    heading: "I tested myself against the best.",
    content: "In 2023, my team placed Top 20 out of 1,000+ teams in Robi Datathon 3.0 and won the Beyond Today Champion & Oracle award.",
    links: [],
    highlight: "Robi Datathon Top 20 · Champion Award"
  },
  {
    id: 6,
    year: "2024",
    heading: "Then I worked at a scale.",
    content: "In 2024, at Grameenphone, I helped understand how 80M+ people use their phones, from the day they join to the day they leave. I made the heavy reports run 40% faster.",
    links: [],
    highlight: "Telco Intelligence · 80M+ Users"
  },
  {
    id: 7,
    year: "PRESENT",
    heading: "Now I’m working on something that matters to families.",
    content: "I lead AI product at BRAC. Our tools help community health workers do in 12 to 18 seconds what used to take 4 to 5 minutes. I also built a reporting product that fills in the paperwork automatically.",
    links: [],
    highlight: "BRAC Health AI · 12-18s vs 4-5 mins"
  }
];

export const FEATURED_PROJECTS: FeaturedProject[] = [
  {
    id: "query-courier",
    title: "QueryCourier",
    organization: "Open Source Project",
    metric: "SQL in · Automated Excel, PDF & Email Delivery",
    period: "Open Source",
    description: "An open-source database query dispatch and automated communication pipeline utility built for fast, resilient analytical workflows.",
    link: "https://github.com/sakib-007/QueryCourier-.git",
    tags: ["SQL Automation", "Excel & PDF Reports", "Scheduled Delivery", "Open Source"],
    videoUrl: "./assets/aistudio/ow7pm_YMKUEQO1yd3GOK8Q__1__d835e103.mp4"
  }
];

export const ABOUT_ME_DATA = {
  sectionTitle: "about me",
  subtitle: "background & career",
  careerParagraph: "Manager of Data Analytics at BRAC leading clinical AI platforms; previously worked as a Data Analyst at Grameenphone and an Associate Data Scientist at SSL Wireless.",
  educationParagraph: "Graduated with a B.Sc. in Computer Science and Engineering from BRAC University in Dhaka.",
  openSource: {
    sectionTitle: "Open Source Project",
    name: "QueryCourier",
    url: "https://github.com/sakib-007/QueryCourier-.git",
    description: "An open-source database query dispatch and automated communication pipeline utility built for fast, resilient analytical workflows."
  }
};

export const SELECTED_WORKS_DATA: ArticleWork[] = [
  {
    id: "h2g2-net",
    platform: "LinkedIn Pulse",
    yearOrType: "2024",
    title: "Understanding Graph Structures: H2G2-Net Model",
    description: "An analytical breakdown of heterogeneous graph neural network structures and the H2G2-Net model for representing complex interconnected data.",
    link: "https://www.linkedin.com/pulse/understanding-graph-structures-h2g2-net-model-sakib-hossain-uhl4c/"
  },
  {
    id: "similarities-embeddings",
    platform: "LinkedIn Pulse",
    yearOrType: "2024",
    title: "How Machines Learn to See Similarities",
    description: "Exploring metric learning, high-dimensional vector embeddings, and the mathematical mechanics behind how neural networks detect patterns.",
    link: "https://www.linkedin.com/pulse/how-machines-learn-see-similarities-sakib-hossain-b9i6c/"
  },
  {
    id: "nn-accuracy-strategies",
    platform: "Medium",
    yearOrType: "2023",
    title: "Strategies and Techniques for Increasing Accuracy in Neural Networks",
    description: "A comprehensive guide on practical techniques, regularizations, data preprocessing, and architectural strategies to elevate model convergence.",
    link: "https://medium.com/@sakibhossain_5300/strategies-and-techniques-for-increasing-accuracy-in-neural-networks-e5fcdc9e5169"
  },
  {
    id: "query-courier-repo",
    platform: "GitHub Repository",
    yearOrType: "Open Source",
    title: "QueryCourier",
    description: "An open-source database query dispatch and automated communication pipeline utility built for fast, resilient analytical workflows.",
    link: "https://github.com/sakib-007/QueryCourier-.git"
  }
];

