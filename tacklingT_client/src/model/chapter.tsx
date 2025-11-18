import { Questions } from "./Questions";

export interface Chapter {
  id: number;
  name: string;
  content: string;
  hasQuestions: boolean;
  questions: Questions[];
  mediaIds: number[];
  chapterVideoUrl: string;
  chapterVideFile: any;
  hasDeleted: number;
  isVideoDeleted: boolean;
  chapterVideoId: number;
}