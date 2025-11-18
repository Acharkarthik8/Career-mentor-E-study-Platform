import React from 'react';
import { Edit2, ChevronDown, ChevronUp, Trash2 } from 'lucide-react';
import ChapterPreview from './ChapterPreview';
import { Course } from '../../model/course';
import { checkAndGenerateFullUrl } from '../../utils/fileUtils';

interface CourseCardProps {
  course: Course;
  onEdit: () => void;
  onToggleExpand: () => void;
  isExpanded: boolean;
  onDelete: () => void;
}

const CourseCard: React.FC<CourseCardProps> = ({ course, onEdit, onToggleExpand, isExpanded, onDelete }) => {

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden">
      <div
        className="p-6 cursor-pointer hover:bg-gray-50 transition-colors"
        onClick={onToggleExpand}
      >
        <div className="flex items-start justify-between">
          <div className="flex gap-4 flex-1">
            {course?.thumbnailUrl! && (
              <img
                src={checkAndGenerateFullUrl(course?.thumbnailUrl!)}
                alt={course.title}
                className="w-24 h-24 object-cover rounded-lg"
              />
            )}
            <div className="flex-1">
              <h3 className="text-xl font-semibold text-gray-900">{course.title}</h3>
              <p className="text-gray-600 mt-2">{course.description}</p>
              <p className="text-sm text-gray-500 mt-2">
                {course.chapters.length} chapters
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={(e) => {
                e.stopPropagation();
                onEdit();
              }}
              className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
            >
              <Edit2 size={20} />
            </button>
            <span className="text-gray-400">
              {isExpanded ? (
                <ChevronDown size={30} />
              ) : (
                <ChevronUp size={30} />
              )
              }
            </span>
            <button
              onClick={(e) => {
                e.stopPropagation();
                onDelete();
              }}
              className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
            >
              <Trash2 size={20} />
            </button>
          </div>
        </div>
      </div>

      {isExpanded && (
        <div className="border-t border-gray-200 bg-gray-50 p-6">
          <h4 className="font-semibold text-gray-900 mb-4">Chapters</h4>
          <div className="space-y-3">
            {course.chapters.map((chapter, idx) => (
              <ChapterPreview key={chapter.id} chapter={chapter} index={idx} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
export default CourseCard;