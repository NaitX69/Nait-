
export enum Screen {
  SignIn,
  Home,
  Ideas,
  Script,
  Voice,
  Video,
  Thumbnail,
  Analytics,
  Collaborations,
  Sponsorships,
  Profile,
}

export interface Idea {
  title: string;
  tags: string[];
  cta: string;
}

export interface Project {
  id: number;
  name: string;
  description: string;
  progress: number;
  dueDate: string;
  pinned: boolean;
  team: string[];
  status?: 'Approved' | 'Pending' | 'Rejected';
  icon: React.ComponentType<{ className?: string }>;
}
