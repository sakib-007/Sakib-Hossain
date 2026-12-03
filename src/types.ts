export interface ChapterLink {
  text: string;
  url: string;
}

export interface JourneyChapter {
  id: number;
  year?: string;
  heading: string;
  content: string;
  links: ChapterLink[];
  highlight?: string;
}

export interface FeaturedProject {
  id: string;
  title: string;
  organization: string;
  metric: string;
  period: string;
  description: string;
  link: string;
  tags: string[];
  videoUrl?: string;
  posterUrl?: string;
}

export type SectionId = 'journey' | 'about' | 'works';

export interface ArticleWork {
  id: string;
  platform: string;
  yearOrType: string;
  title: string;
  description: string;
  link: string;
}

