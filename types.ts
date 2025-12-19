export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export type PlaygroundMode = 'AGGREGATION' | 'FORMS' | 'NETWORK' | 'MATH' | 'REPAIR';

export interface LessonSection {
  id: string;
  title: string;
  introContent: string; // Text before the quiz
  outroContent: string; // Text revealed after the quiz
  imagePrompt?: string; 
  keyConcepts: string[];
  playgroundMode: PlaygroundMode;
  quiz?: QuizQuestion;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: number;
}

export enum Tab {
  LESSON = 'LESSON',
  TUTOR = 'TUTOR',
  VISUALIZATION = 'VISUALIZATION'
}