export interface UserProfile {
  id: string;
  name: string;
  email: string;
  createdAt: string; // ISO date string or Firebase Timestamp
  imageURL?: string;
  onboardingCompleted: boolean;
  preferences?: {
    domain?: string;
    level?: string;
    timeCommitment?: string;
  };
}

export type SkillStatus = 'locked' | 'unlocked' | 'in-progress' | 'completed';

export interface Skill {
  id: string;
  title: string;
  description?: string;
  status: SkillStatus;
  dependencies: string[]; // IDs of preceding skills that must be completed
  lessons?: Lesson[];
}

export interface LessonSection {
  id: string;
  title: string;
  content: string; // Rich markdown content
}

export interface Lesson {
  id: string;
  skillId: string;
  title: string;
  content: string; // Markdown or rich text content for the lesson (fallback)
  sections?: LessonSection[];
  exercises?: Exercise[];
  isCompleted: boolean;
}

export type ExerciseType = 'quiz' | 'practical' | 'essay';

export interface Exercise {
  id: string;
  lessonId: string;
  type: ExerciseType;
  prompt: string;
  expectedAnswer?: string; // Optional depending on generation
  userAnswer?: string;
  feedback?: {
    score: number; // 0 to 100
    advice: string;
  };
  isCompleted: boolean;
}

export interface SkillTree {
  id: string;
  userId: string;
  goal: string;
  skills: Skill[];
}
