export interface UserAnswer {
  id: number;
  userId: number;
  questionId: number;
  answerText?: string;
  answerJson?: any;
  selectedOptions?: number[];
  version: number;
  createdAt: string;
  updatedAt: string;
}