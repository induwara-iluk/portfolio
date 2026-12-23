export type Link = { label: string; url: string };

export type Profile = {
  name: string;
  role: string;
  interests: string[];
  status: string;
  location: string;
  about: string[]; // paragraphs; **bold** is supported
  ctaLabel: string;
  photoUrl: string;
  cvUrl: string;
  email: string;
  linkedin: string;
  github: string;
  youtube: string;
  kaggle: string;
  scholar: string;
  contactTagline: string;
  skillsTitle: string;
  coursework: string[];
};

export type Experience = {
  id: string;
  start: string;
  end: string;
  role: string;
  org: string;
  location: string;
  summary: string;
  bullets: string[];
  hidden?: boolean;
};

export type Figure =
  | "eeg"
  | "shrimp"
  | "code"
  | "web"
  | "agent"
  | "power"
  | "rfid"
  | "vision";

export type Project = {
  id: string;
  title: string;
  category: string;
  year: string;
  role: string;
  summary: string;
  description: string;
  tags: string[];
  links: Link[];
  image: string;
  figure: Figure;
  featured?: boolean;
  hidden?: boolean;
};

export type SkillGroup = { id: string; name: string; items: string[] };

export type Education = {
  id: string;
  years: string;
  institution: string;
  qualification: string;
  highlights: string[];
};

export type Award = {
  id: string;
  year: string;
  title: string;
  result: string;
  forWhat: string;
};

export type Volunteering = {
  id: string;
  years: string;
  org: string;
  role: string;
  summary: string;
};

export type SiteContent = {
  profile: Profile;
  experience: Experience[];
  projects: Project[];
  skills: SkillGroup[];
  education: Education[];
  awards: Award[];
  volunteering: Volunteering[];
};

export type SectionKey = keyof SiteContent;
export const SECTION_KEYS: SectionKey[] = [
  "profile",
  "experience",
  "projects",
  "skills",
  "education",
  "awards",
  "volunteering",
];
