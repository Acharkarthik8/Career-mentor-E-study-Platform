import React from 'react';
import { BookOpen, Clock } from 'lucide-react';
import { UserProgress } from '../../model/UserProgress';
import { Course } from '../../model/course';
import { checkAndGenerateFullUrl } from '../../utils/fileUtils';

interface CourseCardProps {
  course: Course;
  progress: UserProgress;
  onClick: () => void;
}

const CourseCard: React.FC<CourseCardProps> = ({ course, progress, onClick }) => {
  const totalChapters = course.chapters.length;
  const completedChapters = progress.completedChapters.length;
  const progressPercentage = totalChapters > 0 ? (completedChapters / totalChapters) * 100 : 0;

  return (
    <div
      onClick={onClick}
      className="bg-white rounded-lg shadow-md overflow-hidden cursor-pointer hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
    >
      {/* Thumbnail */}
      <div className="relative h-48 bg-gradient-to-br from-blue-500 to-purple-600 overflow-hidden">
        {course.thumbnailUrl ? (
          <img
            src={checkAndGenerateFullUrl(course.thumbnailUrl)}
            alt={course.title}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <BookOpen size={64} className="text-white opacity-50" />
          </div>
        )}

        <div className="absolute top-3 right-1 flex flex-col gap-2 items-end">
          {/* Optional Badge */}
          {course.isOptional && (
            <div className="bg-blue-600 text-white px-3 py-1 rounded-full text-xs font-semibold shadow-lg">
              Optional
            </div>
          )}
        </div>

        {/* Progress Badge */}
        <div className="absolute top-3 left-3 bg-white px-3 py-1 rounded-full text-xs font-semibold shadow-lg">
          {Math.round(progressPercentage)}%
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        <h3 className="text-lg font-bold text-gray-900 mb-2 line-clamp-2">
          {course.title}
        </h3>
        
        <p className="text-sm text-gray-600 mb-4 line-clamp-2">
          {course.description}
        </p>

        {/* Progress Bar */}
        <div className="mb-3">
          <div className="flex justify-between text-xs text-gray-600 mb-1">
            <span>Progress</span>
            <span>{completedChapters} / {totalChapters} chapters</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className="bg-gradient-to-r from-blue-500 to-purple-600 h-2 rounded-full transition-all duration-300"
              style={{ width: `${progressPercentage}%` }}
            />
          </div>
        </div>

        {/* Meta Info */}
        <div className="flex items-center text-xs text-gray-500">
          <Clock size={14} className="mr-1" />
          <span>
            {progressPercentage === 100 ? 'Completed' : progressPercentage > 0 ? 'In Progress' : 'Not Started'}
          </span>
        </div>
      </div>
    </div>
  );
};

export default CourseCard;