import { QuestionType } from "./enums/QuestionTypes";
import { QuestionConfig } from "./QuestionConfig";
import { QuestionOption } from "./QuestionOption";

export interface Questions {
  id: number;
  // chapterId: number;
  questionType: QuestionType;
  title: string;
  description?: string;
  orderNumber: number;
  isRequired: boolean;
  config?: QuestionConfig;
  questionOptions: QuestionOption[];
  createdAt: string;
  updatedAt: string;
  isDeleted: boolean;
}