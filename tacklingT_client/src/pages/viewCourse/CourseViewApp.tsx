import { use, useEffect, useState } from 'react';
import CourseCard from './CourseCardCom';
import CourseViewer from './CourseViewer';
import { UserProgress } from '../../model/UserProgress';
import { Course } from '../../model/course';
import { getListCourse } from '../../services/CourseService';
import { getUser } from '../../utils/LocalStorageUtil';
import { User } from '../../model/User';
import { UserRole } from '../../model/enums/UserRoles';
import { getReadingProgressList } from '../../services/UserService';
import PageMeta from '../../components/common/PageMeta';
import PageBreadcrumb from '../../components/common/PageBreadCrumb';

const CourseViewerApp: React.FC = () => {

  const [courseList, setCourseList] = useState<Course[]>([]);
  const [courseListState, getCourse] = getListCourse();
  const [userData, setUserData] = useState<User | null>(() => getUser() as User);
  const [userProgress, setUserProgress] = useState<UserProgress[]>([])
  const [listReadingProgressState, getProgressList] = getReadingProgressList()
  const [selectedProgress, setSelectedProgress] = useState<UserProgress>();

  // useEffect(() => {
  //   const user = 
  //   if (user) { setUserData(user) }
  // }, [])

  useEffect(() => {
    fetchProgressList();
  }, [])

  const fetchProgressList = async () => {
    await getProgressList()
  }

  useEffect(() => {
    if (listReadingProgressState?.data) {
      setUserProgress(listReadingProgressState?.data)
    }
  }, [listReadingProgressState?.data])

  useEffect(() => {
    const langId = [UserRole.SuperAdmin, UserRole.Admin].includes(userData?.roleId!)
      ? 0
      : userData?.languageId;
    getCourseList(langId);
  }, [])

  const getCourseList = async (languageId?: number) => {
    await getCourse(languageId ?? 0);
  }

  useEffect(() => {
    if (courseListState?.data) {
      setCourseList(courseListState?.data);
    }
  }, [courseListState?.data]);

  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);

  const handleCourseSelect = (course: Course) => {
    setSelectedCourse(course);

    // Initialize progress if not exists
    console.log("userProgress", userProgress);
    const selectedCourseProgress = userProgress.find(up => up.courseId === course.id)

    if (!selectedCourseProgress) {
      setUserProgress({
        ...userProgress,
        [course.id!]: {
          courseId: course.id,
          completedChapters: [],
          lastAccessedChapter: course.chapters[0]?.id
        }
      });

      setSelectedProgress({
        courseId: course.id,
        completedChapters: [],
        lastAccessedChapter: course.chapters[0]?.id
      })
    } else {
      setSelectedProgress(selectedCourseProgress)
    }
  };

  const handleUpdateProgress = (progress: UserProgress) => {
    setUserProgress({
      ...userProgress,
      [progress.courseId]: progress
    });

    setSelectedProgress(progress);
    fetchProgressList();
  };

  if (selectedCourse) {
    return (
      <CourseViewer
        course={selectedCourse}
        progress={selectedProgress!}
        onBack={() => setSelectedCourse(null)}
        onUpdateProgress={handleUpdateProgress}
      />
    );
  }

  return (
    <><PageMeta
      title="Tackling Tinnitus"
      description="This is the LMS e-learning website" />
      <PageBreadcrumb pageTitle={"My Learning Dashboard"} /><div className="space-y-6"></div>
    <div className="min-h-screen bg-gray-50 p-4 sm:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto">
          {/* <div className="mb-8">
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-2">
            My Learning Dashboard
          </h1>
          <p className="text-gray-600">
            Continue your learning journey
          </p>
        </div> */}

        {/* Course Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
          {courseList.map(course => (
            <CourseCard
              key={course.id}
              course={course}
              progress={
                userProgress.find(up => up.courseId === course.id) ?? { courseId: course.id, completedChapters: [] }
              }
              onClick={() => handleCourseSelect(course)}
            />
          ))}
        </div>
      </div>
    </div>
    </>
  );
};

export default CourseViewerApp;