import { QuestionType } from "./enums/QuestionTypes";
import { QuestionConfig } from "./QuestionConfig";
import { QuestionOption } from "./QuestionOption";
import { UserAnswer } from "./UserAnswer";

export interface QuestionsWithAnswers {
  questionId: number;
  chapterId: number;
  questionType: QuestionType;
  title: string;
  description?: string;
  orderNumber: number;
  isRequired: boolean;
  config?: QuestionConfig;
  questionOptions: QuestionOption[];
  createdAt: string;
  updatedAt: string;
  userAnswers: UserAnswer[]
}