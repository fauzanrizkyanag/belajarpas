export type LearningStyle = "visual" | "auditory" | "kinesthetic";

export interface QuizOption {
  id: string;
  label: string;
  style: LearningStyle;
}

export interface QuizQuestion {
  id: number;
  question: string;
  options: QuizOption[];
}

export type QuizAnswers = Record<number, QuizOption>;

export interface UserData {
  name: string;
  email: string;
}

export interface QuizResult {
  scores: Record<LearningStyle, number>;
  percentages: Record<LearningStyle, number>;
  primaryStyles: LearningStyle[];
}
