export interface QuizQuestion {
  question: string;
  options: string[];
  correctAnswer: string; // The text of the correct answer
  explanation?: string;
}

export interface QuizState {
  questions: QuizQuestion[];
  currentQuestionIndex: number;
  score: number;
  isFinished: boolean;
  selectedOption: string | null;
}
