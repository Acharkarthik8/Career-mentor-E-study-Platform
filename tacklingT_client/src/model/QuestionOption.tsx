export interface QuestionOption {
  id: number;
  questionId: number;
  optionText: string;
  optionValue: string;
  orderNumber: number;
  isOtherOption: boolean;
}