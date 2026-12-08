// User
export interface User {
  name: string;
  description: string[];
  talent_description: string;
  short_description: string;
  email: string;
  github_account: string;
  linkedIn_account: string;
  resume: string;
  education: Education[];
  skills: SkillCategory[];
}

export interface Education {
  id: string;
  college_image: string;
  name: string;
  course: string;
  website: string;
  start_date: string;
  end_date: string;
}

export interface SkillCategory {
  title: string;
  skills: string[];
}

// Project
export interface Project {
  id: string;
  title: string;
  timeline: string;
  description: string;
  technologies: string[];
  isFinished: boolean;
  isDeployed: boolean;
  liveUrl: string | null;
  codebase: string;
}
