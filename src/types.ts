export interface Project {
  id: number;
  title: string;
  subtitle: string;
  category: string;
  description: string;
  details: string[];
  icon: string;
  color: string;
}

export interface Skill {
  category: string;
  items: string[];
  icon: string;
  color: string;
}

export interface Education {
  degree: string;
  period: string;
  institution: string;
  description: string;
}
