
export interface Question {
  question: string;
  options: string[];
  correctAnswerIndex: number;
  explanation: string;
}

export enum QuizState {
  START,
  LOADING,
  ACTIVE,
  FINISHED,
}
