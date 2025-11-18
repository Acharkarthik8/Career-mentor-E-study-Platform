import { X, Save, Plus } from 'lucide-react';
import { Course } from '../../model/course';
import { Chapter } from '../../model/chapter';
import CourseForm from './CourseForm';
import ChapterEditor from './ChapterEditor';
import { LanguageBody } from '../../model/LanguageBody';
import Button from '../../components/ui/button/Button';
import { Questions } from '../../model/Questions';

interface CourseModalProps {
  course: Course;
  language: LanguageBody[];
  baseCourse: Course[];
  onClose: () => void;
  onSave: () => void;
  onCourseChange: (course: Course) => void;
  onChapterUpdate: (chapterId: number, field: keyof Chapter, value: any) => void;
  onChapterDelete: (chapterId: number) => void;
  onChapterAdd: () => void;
  onQuestionAdd: (chapterId: number) => void;
  onQuestionUpdate: (chapterId: number, questionId: number, field: keyof Questions, value: any) => void;
  onQuestionDelete: (chapterId: number, questionId: number) => void;
  isSaving: boolean;
  // onDeleteVideo: (chapterID: number) => void;

}

const CourseModal: React.FC<CourseModalProps> = ({ 
  course, 
  language,
  baseCourse,
  onClose, 
  onSave, 
  onCourseChange, 
  onChapterUpdate, 
  onChapterDelete, 
  onChapterAdd, 
  onQuestionAdd, 
  onQuestionUpdate, 
  onQuestionDelete,
  isSaving,
  // onDeleteVideo,

}) => {

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg w-full max-w-5xl max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-white border-b border-gray-200 p-6 flex justify-between items-center z-10">
          <h2 className="text-2xl font-bold text-gray-900">
            {course.id ? 'Edit Course' : 'Create New Course'}
          </h2>
          <Button onClick={onClose} className="text-gray-400 hover:text-gray-600">
            <X size={24} />
          </Button>
        </div>

        <div className="p-6 space-y-6">
          <CourseForm course={course} onChange={onCourseChange} language={language} baseCourse={baseCourse} />

          <div className="border-t border-gray-200 pt-6">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-semibold text-gray-900">Chapters</h3>
              <Button
                onClick={onChapterAdd}
                className="flex items-center gap-2 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors text-sm"
              >
                <Plus size={16} />
                Add Chapter
              </Button>
            </div>

            <div className="space-y-6">
              {course.chapters
                .filter(chapter => chapter.hasDeleted !== 1)
                .map((chapter, idx) => (
                <ChapterEditor
                  key={chapter.id}
                  chapter={chapter}
                  index={idx}
                  onUpdate={onChapterUpdate}
                  onDelete={onChapterDelete}
                  onAddQuestion={onQuestionAdd}
                  onUpdateQuestion={onQuestionUpdate}
                  onDeleteQuestion={onQuestionDelete}
                    // onDeleteVideo={onDeleteVideo}
                />
              ))}
            </div>
          </div>
        </div>

        <div className="sticky bottom-0 bg-white border-t border-gray-200 p-6 flex justify-end gap-4">
          <button
            onClick={onClose}
            className="px-6 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
          >
            Cancel
          </button>
          <Button
            onClick={onSave}
            className="flex items-center gap-2 bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors"
            isLoading={isSaving}
            loaderText='Saving'
          >
            <Save size={20} />
            {course.id ? 'Update Course' : 'Save Course'}
          </Button>
        </div>
      </div>
    </div>
  );
};

export default CourseModal;