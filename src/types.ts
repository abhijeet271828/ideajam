export interface Glimpse {
  id: string;
  title: string;
  creator: string;
  category: 'cinema' | 'design' | 'cyber' | 'nature' | 'editorial' | 'architecture' | 'abstract';
  url: string;
  aspect?: string;
  color?: string;
  palette?: string[]; // 5 HEX colors extracted
  description?: string;
  keywords?: string[];
  mood?: string;
}

export interface IdeaItem {
  id: string;
  title: string;
  tagline: string;
  author: string;
  avatar: string;
  category: string;
  tags: string[];
  votes: number;
  hasVoted?: boolean;
  coverImage: string;
  createdAt: string;
  glimpsesCount: number;
  sourceGlimpseIds?: string[];
  specs?: {
    techStack?: string;
    targetAudience?: string;
    designVibe?: string;
  };
  remixCount?: number;
  forkedFrom?: string;
}

export type IntroStage = 
  | 'focus'        // 0: single hero glimpse
  | 'expanding'    // 1: 3x3 grid
  | 'dense'        // 2: 6x6 grid
  | 'galaxy'       // 3: 12x10 huge mosaic
  | 'converging'   // 4: tiles sucking into ideajam text
  | 'revealed';    // 5: ideajam glowing brand finish

export type CameraLayoutMode = 'matrix' | 'vortex' | 'depth';

export interface ToastMessage {
  id: string;
  title: string;
  description?: string;
  type?: 'success' | 'info' | 'spark';
}

export interface LiveReaction {
  id: string;
  emoji: string;
  x: number; // percentage across screen
  y: number;
}

export interface SynthesizedSparkBlueprint {
  title: string;
  tagline: string;
  problemStatement: string;
  solutionArchitecture: string;
  designVibe: string;
  techKeywords: string[];
  targetAudience: string;
  palette: string[];
  coverGlimpse: Glimpse;
  sourceGlimpses: Glimpse[];
}
