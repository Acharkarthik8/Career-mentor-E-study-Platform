interface Question {
  id: number;
  type: 'single_choice' | 'multiple_choice';
  question: string;
  options: string[];
  answer: string;
}

interface Chapter {
  id: number;
  name: string;
  content: string;
  hasQuestions: boolean;
  questions: Question[];
}

interface Course {
  id?: number;
  name: string;
  description: string;
  thumbnail: string | null;
  chapters: Chapter[];
  createdAt?: string;
}
