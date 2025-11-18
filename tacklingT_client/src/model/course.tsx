import {Chapter} from './chapter'

export interface Course {
  id?: number;
  title: string;
  description: string;
  thumbnailUrl: string | null;
  languageId: number,
  chapters: Chapter[];
  createdAt?: string;
  parentCourseId: number,
  thumbnailFile?: File,
  isOptional: boolean
}