
export type Rating = 'General' | 'Teen' | 'Mature' | 'Explicit';
export type UILanguage = 'English' | 'Russian' | 'Ukrainian';
export type IntensityLevel = 'Mild' | 'Moderate' | 'Explicit' | 'Extreme';

export interface StoryParameters {
  fandom: string;
  characters: string;
  genre: string;
  rating: Rating;
  length: 'Short' | 'Medium' | 'Long';
  prompt: string;
  language: 'English' | 'Russian' | 'Ukrainian';
  negativePrompt?: string;
  styleInfluence?: string;
  adultContentIntensity?: IntensityLevel;
}

export interface GeneratedStory {
  title: string;
  content: string;
  summary: string;
  metadata: StoryParameters;
}

export enum AppStatus {
  IDLE = 'IDLE',
  GENERATING = 'GENERATING',
  SUCCESS = 'SUCCESS',
  ERROR = 'ERROR'
}
