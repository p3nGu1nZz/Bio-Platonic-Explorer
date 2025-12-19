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
  content: string; // Markdown-like or plain text
  imagePrompt?: string; // For placeholder generation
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