import { formatDate } from "@fullcalendar/core/index.js";
import { Loader, Edit2, ChevronUp, ChevronDown, Eye, Clock, Video, Maximize, X } from "lucide-react";
import PageBreadcrumb from "../components/common/PageBreadCrumb";
import PageMeta from "../components/common/PageMeta";
import { useEffect, useRef, useState } from "react";
import { CourseFilm } from "../model/CourseFilm";
import { getCourseFilms } from "../services/UserService";
import { checkAndGenerateFullUrl } from "../utils/fileUtils";

const ViewCourseFilms: React.FC = () => {

    const [courseFilms, setCourseFilms] = useState<CourseFilm[]>([]);
    const [courseFilmState, listFilms] = getCourseFilms();
    const [selectedFilm, setSelectedFilm] = useState<CourseFilm | null>(null);
    const [isPopupOpen, setIsPopupOpen] = useState(false);
    const videoRef = useRef<HTMLVideoElement>(null);

    useEffect(() => {
        fetchFilms();
    }, [])

    const fetchFilms = async () => {
        await listFilms();
    }

    useEffect(() => {
        if (courseFilmState?.data) {
            setCourseFilms(courseFilmState?.data)
        }
    }, [courseFilmState?.data])


    const handleSelectFilm = (film: CourseFilm) => {
        setSelectedFilm(film);
        setIsPopupOpen(true);
    };

    const handleClosePopup = () => {
        setIsPopupOpen(false);
        if (videoRef.current) {
            videoRef.current.pause();
        }
    };

    const handleFullscreen = () => {
        if (videoRef.current) {
            if (videoRef.current.requestFullscreen) {
                videoRef.current.requestFullscreen();
            }
        }
    };

    return (
        <><PageMeta
            title="Tackling Tinnitus"
            description="This is the LMS e-learning website" />
            <PageBreadcrumb pageTitle={"Films"} /><div className="space-y-6"></div>
            <div className="min-h-screen bg-gray-50 p-2">
                <div className="mx-auto">
                    {courseFilmState.loading &&
                        <div className="flex items-center justify-center w-full h-full">
                            <Loader />
                        </div>
                    }

                    {!courseFilmState.loading && courseFilms.length === 0 && (
                        <div className="flex flex-col items-center justify-center h-[60vh]">
                            <h3 className="text-xl font-semibold text-gray-800 dark:text-white/90">
                                Films not found
                            </h3>
                        </div>
                    )}
                    <div className="bg-white rounded-lg shadow-md overflow-hidden">
                        {/* Video List */}
                        <div className="divide-y divide-gray-200">
                            {courseFilms.map((film) => (
                                <button
                                    key={`${film.courseId}-${film.chapterId}`}
                                    onClick={() => handleSelectFilm(film)}
                                    className="w-full px-6 py-4 flex items-center gap-3 hover:bg-blue-50 transition-colors duration-200 text-left"
                                >
                                    <Video className="w-5 h-5 text-blue-600 flex-shrink-0" />
                                    <span className="text-blue-600 font-medium">
                                        {film.courseName} / {film.chapterName}
                                    </span>
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Video Popup Modal */}
                    {isPopupOpen && selectedFilm && (
                        <div
                            className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4"
                            onClick={handleClosePopup}
                        >
                            <div
                                className="bg-white rounded-lg max-w-3xl w-full overflow-hidden"
                                onClick={(e) => e.stopPropagation()}
                            >
                                {/* Header */}
                                <div className="bg-gray-800 px-6 py-4 flex justify-between items-center">
                                    <h2 className="text-xl font-bold text-white">
                                        {selectedFilm.chapterName}
                                    </h2>
                                    <div className="flex gap-2">
                                        <button
                                            onClick={handleFullscreen}
                                            className="text-white hover:text-gray-300 p-2 rounded hover:bg-gray-700 transition-colors"
                                            title="Fullscreen"
                                        >
                                            <Maximize className="w-5 h-5" />
                                        </button>
                                        <button
                                            onClick={handleClosePopup}
                                            className="text-white hover:text-gray-300 p-2 rounded hover:bg-gray-700 transition-colors"
                                            title="Close"
                                        >
                                            <X className="w-5 h-5" />
                                        </button>
                                    </div>
                                </div>

                                {/* Video Container */}
                                <div className="bg-black flex justify-center items-center p-8">
                                    <video
                                        ref={videoRef}
                                        src={checkAndGenerateFullUrl(selectedFilm.filmUrl)}
                                        controls
                                        controlsList="nodownload"  
                                        className="w-[400px] h-[225px] rounded-lg shadow-lg"
                                        key={selectedFilm.filmUrl}
                                        autoPlay
                                    />
                                </div>

                                {/* Footer Info */}
                                <div className="bg-gray-100 px-6 py-4">
                                    <p className="text-sm text-gray-600">
                                        <span className="font-semibold">Course:</span> {selectedFilm.courseName}
                                    </p>
                                    <p className="text-sm text-gray-600">
                                        <span className="font-semibold">Chapter:</span> {selectedFilm.chapterName}
                                    </p>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </>
    )

};
export default ViewCourseFilms;