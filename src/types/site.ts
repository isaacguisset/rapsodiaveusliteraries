export interface NavNode {
  label: string;
  href: string;
  children: NavNode[];
}

export interface InlineLink {
  text: string;
  href: string;
}

export interface TextBlock {
  type: 'h1' | 'h2' | 'h3' | 'h4' | 'p' | 'blockquote';
  text: string;
  links?: InlineLink[];
}

export interface ImageBlock {
  type: 'image';
  src: string;
  fullSrc: string;
  alt: string;
  linkHref: string | null;
}

export interface VideoBlock {
  type: 'video';
  sources: string[];
}

export interface AudioBlock {
  type: 'audio';
  sources: string[];
}

export interface IframeBlock {
  type: 'iframe';
  kind: 'youtube' | 'vimeo' | 'pdf' | 'embed';
  src: string;
  title: string;
}

export interface LinkBlock {
  type: 'link';
  text: string;
  href: string;
  isButton: boolean;
  external: boolean;
}

export interface ListBlock {
  type: 'list';
  ordered: boolean;
  items: string[];
}

export type ContentItem =
  | TextBlock
  | ImageBlock
  | VideoBlock
  | AudioBlock
  | IframeBlock
  | LinkBlock
  | ListBlock;

export interface SectionBlock {
  bgImages: string[];
  items: ContentItem[];
}

export interface Breadcrumb {
  label: string;
  path: string;
}

export type PageCategory =
  | 'home'
  | 'about'
  | 'seasons-hub'
  | 'season'
  | 'recital'
  | 'concurs-hub'
  | 'concurs-edition'
  | 'historic'
  | 'calendar';

export interface PageData {
  path: string;
  title: string;
  category: PageCategory;
  seasonLabel: string;
  parentPath: string | null;
  childrenPaths: string[];
  breadcrumbs: Breadcrumb[];
  coverImage: string | null;
  excerpt: string;
  imageCount: number;
  videoCount: number;
  hasPdf: boolean;
  sections: SectionBlock[];
}

export interface CalendarEvent {
  date: string;
  year: number;
  month: number;
  day: number;
  title: string;
  subtitle: string;
  dayLabel: string;
  time: string;
  venue: string;
  pagePath: string;
}

export interface SiteBundle {
  siteName: string;
  logoUrl: string;
  address: string;
  email: string;
  founded: number;
  navTree: NavNode[];
  calendarEvents: CalendarEvent[];
  pages: Record<string, PageData>;
}
