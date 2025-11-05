import React from 'react';

export enum Screen {
  SignIn,
  Onboarding,
  Home,
  Plan,
  Create,
  Connect,
  Analytics,
  Ideas,
  Script,
  Voice,
  Video,
  Thumbnail,
  SEO,
  Profile,
}

export interface User {
  fullName: string;
  email?: string;
  age: string;
  gender: string;
  creatorStatus: string;
  language: string;
  platforms: string[];
  connectedPlatforms: string[];
  contentFormats: string[];
  contentGenres: string[];
}

export interface Idea {
  title: string;
  tags: string[];
  cta: string;
}

export type KanbanStatus = 'Idea' | 'Script' | 'Shoot' | 'Edit' | 'Publish';

export interface Project {
  id: number;
  name: string;
  description: string;
  progress: number;
  dueDate: string;
  pinned: boolean;
  team: string[];
  status?: 'Approved' | 'Pending' | 'Rejected';
  // Add kanbanStatus for the new Plan screen
  kanbanStatus: KanbanStatus;
  icon: React.ComponentType<{ className?: string }>;
}

export interface ActionItem {
  id: number;
  text: string;
  project: string;
  completed: boolean;
}