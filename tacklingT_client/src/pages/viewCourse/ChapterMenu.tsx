import { Check, ChevronRight } from 'lucide-react';
import { Chapter } from '../../model/chapter';

interface ChapterMenuProps {
  chapters: Chapter[];
  activeChapterId: number;
  completedChapters: number[];
  onChapterSelect: (chapterId: number) => void;
}

const ChapterMenu: React.FC<ChapterMenuProps> = ({ 
  chapters, 
  activeChapterId, 
  completedChapters,
  onChapterSelect 
}) => {
  return (
    <div className="bg-white rounded-lg shadow-md p-4">
      <h3 className="text-base font-bold text-gray-900 mb-3">Chapters</h3>
      <div className="space-y-2">
        {chapters.map((chapter, index) => {
          const isActive = chapter.id === activeChapterId;
          const isCompleted = completedChapters.includes(chapter.id);

          return (
            <button
              key={chapter.id}
              onClick={() => onChapterSelect(chapter.id)}
              className={`w-full text-left p-3 rounded-lg transition-all duration-200 flex items-center justify-between group ${
                isActive
                  ? 'bg-blue-600 text-white shadow-md'
                  : 'bg-gray-50 text-gray-700 hover:bg-gray-100'
              }`}
            >
              <div className="flex items-center flex-1 min-w-0">
                <span className={`text-xs font-semibold mr-3 flex-shrink-0 ${
                  isActive ? 'text-white' : 'text-gray-400'
                }`}>
                  {index + 1}
                </span>
                <span className="text-sm font-medium truncate">
                  {chapter.name}
                </span>
              </div>
              
              <div className="flex items-center ml-2 flex-shrink-0">
                {isCompleted && (
                  <div className={`mr-2 ${isActive ? 'text-white' : 'text-green-500'}`}>
                    <Check size={16} />
                  </div>
                )}
                <ChevronRight 
                  size={16} 
                  className={`${isActive ? 'text-white' : 'text-gray-400 group-hover:text-gray-600'}`}
                />
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};
export default ChapterMenu;