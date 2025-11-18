import { ArrowLeft } from 'lucide-react';
import ChapterMenu from './ChapterMenu';
import ChapterContent from './ChapterContent';
import { UserProgress } from '../../model/UserProgress';
import { useState, useRef, useEffect } from 'react';
import { Course } from '../../model/course';
import { getSaveReadingProgress } from '../../services/UserService';
import { log } from 'node:console';
import { UserReading } from '../../model/UserReading';
import { getUserId } from '../../utils/LocalStorageUtil';
import { saveReadingProgress } from '../../services/api/Apis';

interface CourseViewerProps {
  course: Course;
  progress: UserProgress;
  onBack: () => void;
  onUpdateProgress: (progress: UserProgress) => void;
}

const CourseViewer: React.FC<CourseViewerProps> = ({ 
  course, 
  progress, 
  onBack,
  onUpdateProgress 
}) => {
  const [activeChapterId, setActiveChapterId] = useState<number>(course.chapters[0]?.id || 0
  );
  const [saveProgressState, saveChapterReading] = getSaveReadingProgress();
  console.log("progress", progress);


  useEffect(() => {
    setActiveChapterId(course.chapters[0]?.id)
  }, [])

  console.log(activeChapterId);

  const contentRef = useRef<HTMLDivElement>(null);

  const activeChapter = course.chapters.find(ch => ch.id === activeChapterId);
  const activeChapterIndex = course.chapters.findIndex(ch => ch.id === activeChapterId);
  const hasNextChapter = activeChapterIndex < course.chapters.length - 1;

  const totalChapters = course.chapters.length;
  const completedChapters = progress.completedChapters.length;
  const courseProgress = totalChapters > 0 ? (completedChapters / totalChapters) * 100 : 0;
  const chapterProgress = activeChapter && progress.completedChapters.includes(activeChapter.id) ? 100 : 0;

  const saveChapterReadingProgress = async (userReading: UserReading) => {
    await saveChapterReading(userReading);
    console.log();

  }

  const handleChapterComplete = () => {
    console.log("completed");

    if (!activeChapter || !getUserId() || !course) return;

    // Update progress state
    const updatedProgress: UserProgress = {
      ...progress,
      completedChapters: progress.completedChapters.includes(activeChapter.id)
        ? progress.completedChapters
        : [...progress.completedChapters, activeChapter.id],
      lastAccessedChapter: activeChapter.id
    };
    // Trigger progress update (frontend state)
    onUpdateProgress(updatedProgress);

    // Prepare UserReading object to send to API
    const userReading: UserReading = {
      userId: getUserId() ?? 0,
      courseId: course?.id!,
      chapterId: activeChapter.id,
      lastReadAt: Date.now(),
      isCompleted: 1
    };

    saveChapterReadingProgress(userReading);

  };

  const handleNextChapter = () => {
    if (hasNextChapter) {
      const nextChapter = course.chapters[activeChapterIndex + 1];
      setActiveChapterId(nextChapter.id);
      if (contentRef.current) {
        contentRef.current.scrollTop = 0;
      }
    }
  };

  const handleChapterSelect = (chapterId: number) => {
    setActiveChapterId(chapterId);
    const updatedProgress: UserProgress = {
      ...progress,
      lastAccessedChapter: chapterId
    };
    onUpdateProgress(updatedProgress);
    if (contentRef.current) {
      contentRef.current.scrollTop = 0;
    }
  };

  if (!activeChapter) {
    return <div>Chapter not found</div>;
  }

  return (
    <div className="h-screen flex flex-col bg-gray-50">
      {/* Fixed Header */}
      <div className="bg-white shadow-sm flex-shrink-0 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
          <div className="flex items-center justify-between mb-3">
            <button
              onClick={onBack}
              className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors"
            >
              <ArrowLeft size={18} />
              <span className="text-sm font-medium">Back to Courses</span>
            </button>
          </div>

          <div>
            <h1 className="text-xl font-bold text-gray-900 mb-3">
              {course.title}
            </h1>
            
            {/* Course Progress Bar */}
            <div className="mb-2">
              <div className="flex justify-between text-xs text-gray-600 mb-1">
                <span>Course Progress</span>
                <span className="font-semibold">{Math.round(courseProgress)}%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className="bg-gradient-to-r from-blue-500 to-purple-600 h-2 rounded-full transition-all duration-500"
                  style={{ width: `${courseProgress}%` }}
                />
              </div>
            </div>

            {/* Chapter Progress Bar */}
            <div>
              <div className="flex justify-between text-xs text-gray-600 mb-1">
                <span>Current Chapter</span>
                <span className="font-semibold">{chapterProgress}%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-1.5">
                <div
                  className="bg-green-500 h-1.5 rounded-full transition-all duration-500"
                  style={{ width: `${chapterProgress}%` }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Content Area - Scrollable */}
      <div className="flex-1 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full py-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 h-full">
            {/* Main Content Area - Scrollable */}
            <div className="lg:col-span-8 h-full overflow-y-auto" ref={contentRef}>
              <ChapterContent
                chapter={activeChapter}
                isCompleted={progress.completedChapters.includes(activeChapter.id)}
                onComplete={handleChapterComplete}
                onNext={handleNextChapter}
                hasNext={hasNextChapter}
              />
            </div>

            {/* Chapter Menu Sidebar - Scrollable */}
            <div className="lg:col-span-4 h-full overflow-y-auto">
              <div className="sticky top-0">
                <ChapterMenu
                  chapters={course.chapters}
                  activeChapterId={activeChapterId}
                  completedChapters={progress.completedChapters}
                  onChapterSelect={handleChapterSelect}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
export default CourseViewer