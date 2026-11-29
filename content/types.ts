import type { Locale } from '@/lib/i18n';

/**
 * Text between [square brackets] is a placeholder still to be filled in.
 * The <Text> component renders it with a dashed underline so gaps are visible.
 */
export type Localized<T = string> = Record<Locale, T>;

export type Stat = { value: string; label: string; accent?: boolean };

export type TimelineItem = {
  date: string;
  org?: string;
  role: string;
  line?: string;
  current?: boolean;
};

export type StackPrincipal = { name: string; abbr: string; since: string; line: string };
export type StackGroup = { name: string; items: string[] };

export type Dictionary = {
  meta: { title: string; description: string; personTitle: string };
  nav: {
    projects: string;
    about: string;
    stack: string;
    contact: string;
    openMenu: string;
    closeMenu: string;
    skip: string;
    lightTheme: string;
    darkTheme: string;
    theme: string;
    language: string;
    mainNav: string;
  };
  anchors: { projects: string; about: string; stack: string; contact: string };
  hero: {
    role: string;
    name: string;
    tagline: string;
    ctaProjects: string;
    ctaResume: string;
    status: string;
    location: string;
    email: string;
    photoAlt: string;
  };
  resumeHref: string;
  stats: Stat[];
  statsLabel: string;
  sections: { featured: string; projects: string; about: string; stack: string; contact: string };
  titles: { projects: string; about: string; stack: string };
  featured: {
    meta: string;
    context: string;
    problemLabel: string;
    problem: string;
    roleLabel: string;
    role: string;
    resultLabel: string;
    result: string;
    cta: string;
    flowLabel: string;
    flow: string[];
    aiStep: number;
    mini: { label: string; title: string; value: string; text: string; todo: string };
  };
  card: { view: string };
  about: { paragraphs: string[]; timelineLabel: string; timeline: TimelineItem[] };
  stack: { principalLabel: string; principal: StackPrincipal[]; groups: StackGroup[] };
  contact: {
    title: string;
    support: string;
    copy: string;
    copied: string;
    resume: string;
  };
  footer: { top: string };
  project: {
    back: string;
    next: string;
    contactTitle: string;
    contactSupport: string;
    contactCta: string;
    onThisPage: string;
    stackLabel: string;
    links: { github: string; site: string; figma: string };
    caseStudy: string;
    coverLabel: string;
    galleryTodo: string;
  };
};

export type ProjectLink = { kind: 'github' | 'site' | 'figma'; href?: string; /** Overrides the default label, e.g. to tell two repos apart. */ label?: Localized };

export type ProjectSection = { id: string; heading: string; body: string[]; items?: { title: string; text: string }[] };

export type ProjectImage = { src: string; alt: Localized; /** Short label shown under gallery images. */ caption?: Localized };

export type Project = {
  slug: string;
  featured?: boolean;
  cover: 'browser' | 'phone' | 'flow';
  title: Localized;
  type: Localized;
  summary: Localized;
  /** Tech names; use { pt, en } only for an item that needs translating. */
  stack: (string | Localized)[];
  links: ProjectLink[];
  /** Extra facts shown in the case-study header (label → value). */
  facts?: Localized<{ label: string; value: string }[]>;
  sections: Localized<ProjectSection[]>;
  /** 16:10 cover (1600 px wide) under /public/projects/<slug>/. Falls back to a CSS mockup. */
  coverImage?: ProjectImage;
  /** Extra screens for the project page. */
  gallery?: ProjectImage[];
  /** Number of gallery slots to reserve until real screenshots exist. */
  gallerySlots?: number;
};
