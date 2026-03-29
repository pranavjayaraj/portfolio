// ─── Page ─────────────────────────────────────────────────────────────────────

export type PageId = 'HOME' | 'PROJECTS' | 'BLOG' | 'RESUME';

// ─── Navigation ───────────────────────────────────────────────────────────────

export interface NavItem {
  label: string;
  icon: string;
  page: PageId;
}

// ─── Projects ─────────────────────────────────────────────────────────────────

export type ProjectStatus = 'PRODUCTION' | 'ARCHIVED';

export interface Project {
  name: string;
  year: string;
  status: ProjectStatus;
  desc: string;
  tags: string[];
}

// ─── Blog ─────────────────────────────────────────────────────────────────────

export interface BlogPost {
  id: string;
  title: string;
  date: string;
  readTime: string;
  tags: string[];
  excerpt: string;
  body: string;
}

// ─── Resume ───────────────────────────────────────────────────────────────────

export interface ResumeEntry {
  company: string;
  role: string;
  period: string;
  location: string;
  points: string[];
}

export interface Skill {
  label: string;
  value: string;
}
