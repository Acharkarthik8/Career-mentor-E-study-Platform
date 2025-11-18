import { useEffect, useState } from 'react';
import CourseModal from './CourseModal';
import CourseCard from './CourseCard';
import { Loader, Plus } from 'lucide-react';
import { Chapter } from '../../model/chapter';
import { Course } from '../../model/course';
import PageMeta from '../../components/common/PageMeta';
import PageBreadcrumb from '../../components/common/PageBreadCrumb';
import { getLanguagesList } from '../../services/Services';
import { LanguageBody } from '../../model/LanguageBody';
import { getBaseCourse, getDeleteChapter, getDeleteCourse, getListCourse, getSaveChapter, getSaveCourse, getUpdateChapter, getUpdateCourse } from '../../services/CourseService';
import { uploadEmbeddedMediaForChapters } from '../../modules/UploadEmbadedMedia';
import { AnyAaaaRecord } from 'dns';
import { getUploadFile } from '../../services/FileUpload';
import Chip from '../../components/chip/Chip';
import ConfirmDialog from '../../components/dialog/ConfirmDialog';
import { Questions } from '../../model/Questions';
import { QuestionType } from '../../model/enums/QuestionTypes';
import { QuestionConfig } from '../../model/QuestionConfig';
import { useToast } from "../../context/ToastContext";
import { toast } from 'react-toastify';
import LoadingScreen from '../../components/loader/LoadingScreen';

const CourseManagement: React.FC = () => {
    const [courses, setCourses] = useState<Course[]>([]);
    const [showModal, setShowModal] = useState<boolean>(false);
    const [expandedCourse, setExpandedCourse] = useState<number | null | any>(null);
    const [currentCourse, setCurrentCourse] = useState<Course | null>(null);
    const [languageState, getLanguage] = getLanguagesList();
    const [languageList, setLanguageList] = useState<LanguageBody[]>([]);
    const [baseCourseState, getBase] = getBaseCourse();
    const [baseCourseList, setBaseCourseList] = useState<Course[]>([]);
    const [saveCourseState, saveCourse] = getSaveCourse();
    const [courseToSave, setCourseToSave] = useState<Course | null>(null);
    const [listCourseState, getCourseList] = getListCourse();
    const [courseList, setCourseList] = useState<Course[]>([]);
    const [deleteCourseState, deleteCourse] = getDeleteCourse();
    const [savedCourseId, setSavedCourseId] = useState<number>();
    const [saveChapterState, saveChapter] = getSaveChapter();
    const [fileUploadState, uploadFileHook] = getUploadFile();
    const [isSaving, setIsSaving] = useState(false);
    const [updateCourseState, updateCourse] = getUpdateCourse();
    const [updateChapterState, updateChapter] = getUpdateChapter();
    const [chipData, setChipData] = useState<{ id: any, name: any }[]>([]);
    const [selectedLang, setSelectedLang] = useState<number | null>(null);
    const [isDialogOpen, setIsDialogOpen] = useState<boolean>(false);
    const [isDeleteCourse, setIsDeleteCourse] = useState<Course>();
    const [deleteChapterState, deleteChapter] = getDeleteChapter();
    const { addToast } = useToast();

    useEffect(() => {
        getInitialCourseList()
    }, []);

    useEffect(() => {
        getLanguage();
        getBase();
    }, []);


    const getInitialCourseList = async (languageId?: any) => {
        await getCourseList(languageId ?? 0);
    }

    useEffect(() => {
        if (languageState?.data) {
            setLanguageList(languageState?.data);

            const data = languageState?.data.map((val: LanguageBody) => ({
                id: val.id,
                name: val.lName
            }));
            setChipData(data);
        }
    }, [languageState?.data]);

    useEffect(() => {
        if (baseCourseState?.data) {
            setBaseCourseList(baseCourseState?.data);
        }
    }, [baseCourseState?.data]);

    useEffect(() => {
        if (listCourseState?.data) {
            setCourseList(listCourseState?.data);
        }

    }, [listCourseState?.data])


    const getEmptyCourse = (): Course => ({
        title: '',
        description: '',
        thumbnailUrl: null,
        chapters: [],
        languageId: 0,
        parentCourseId: 0,
        isOptional: false,
    });

    const handleCreateCourse = (): void => {
        setCurrentCourse(getEmptyCourse());
        setShowModal(true);
    };

    const handleEditCourse = (course: Course): void => {
        setCurrentCourse({ ...course });
        setShowModal(true);
    };

    const handleDeleteCourse = async (): Promise<void> => {
        if (isDeleteCourse?.id) {
            await deleteCourse(isDeleteCourse?.id);
            setIsDialogOpen(false);
            setIsDeleteCourse(undefined);
            getInitialCourseList();
        }
    }

    const handleSaveCourse = async (): Promise<void> => {

        if (!currentCourse || !currentCourse.title.trim()) {
            addToast('Please enter course name', 'error');
            return;
        } else if (currentCourse.language_id === 0) {
            addToast('Please select a language', 'error');
            return;
        }
        setCourseToSave(currentCourse);
        console.log("currentCourse", currentCourse); return

        // await saveCourse(updatedCourse);
        // setShowModal(false);
        // setCurrentCourse(null);
    };

    const handleChapterAdd = (): void => {
        if (!currentCourse) return;

        const newChapter: Chapter = {
            id: Date.now(),
            name: '',
            content: '',
            hasQuestions: false,
            questions: [],
            mediaIds: [],
            chapterVideoUrl: "",
            chapterVideFile: {},
            hasDeleted: 0,
            isVideoDeleted: false,
            chapterVideoId: 0
        };
        setCurrentCourse({
            ...currentCourse,
            chapters: [...currentCourse.chapters, newChapter]
        });
    };

    const handleChapterUpdate = (chapterId: number, field: keyof Chapter, value: AnyAaaaRecord): void => {
        if (!currentCourse) return;

        setCurrentCourse({
            ...currentCourse,
            chapters: currentCourse.chapters.map(ch => {
                if (ch.id !== chapterId) return ch;

                if (field === "isVideoDeleted" && value) {
                    return {
                        ...ch,
                        isVideoDeleted: true,
                        chapterVideoUrl: ''
                    };
                }

                return { ...ch, [field]: value };
            })
        });
    };


    const handleChapterVideoDel = (chapterId: number): void => {
        if (!currentCourse) return;

        const updatedCourse = {
            ...currentCourse,
            chapters: currentCourse.chapters.map(ch => {
                if (ch.id === chapterId) {
                    // Preserve chapterVideoId for backend deletion, but clear UI video data
                    return {
                        ...ch,
                        isVideoDeleted: true,
                        chapterVideoUrl: "", // Clear video URL in UI
                        chapterVideFile: null // Clear any new file selection
                    };
                }
                return ch;
            })
        };

        console.log("updatedCourse", updatedCourse);

        setCurrentCourse(updatedCourse);


    };
    const handleChapterDelete = (chapterId: number): void => {
        if (!currentCourse) return;
        console.log("chapterId", chapterId);

        setCurrentCourse({
            ...currentCourse,
            chapters: currentCourse.chapters.filter(ch => ch.id !== chapterId)
        });

        setCurrentCourse({
            ...currentCourse,
            chapters: currentCourse.chapters.map(ch =>
                ch.id === chapterId && chapterId > 0
                    ? { ...ch, hasDeleted: 1 }  // mark as deleted
                    : ch
            )
        });

        // if (chapterId > 0) {
        //     hasDeleteChapter(chapterId);
        // }
    };

    // const hasDeleteChapter = async (chapterId: number) => {
    //     await deleteChapter(chapterId);
    // }

    const handleQuestionAdd = (chapterId: number): void => {
        if (!currentCourse) return;

        const newQuestion: Questions = {
            id: Date.now(),
            // chapterId: number;
            questionType: QuestionType.TEXTAREA,
            title: '',
            description: '',
            orderNumber: 0,
            isRequired: true,
            config: {
                tableColumns: [],
                tableRows: 0,
                placeholder: '',
                maxLength: 500,
                minLength: 10,
                hasOtherOption: false,
                allowMultiple: false,
            },
            createdAt: '',
            updatedAt: '',
            isDeleted: false,
            questionOptions: {
                id: Date.now(),
                questionId: 0,
                optionText: '',
                optionValue: '',
                orderNumber: 0,
                isOtherOption: false
            }
        };

        setCurrentCourse({
            ...currentCourse,
            chapters: currentCourse.chapters.map(ch =>
                ch.id === chapterId
                    ? { ...ch, questions: [...ch.questions, newQuestion] }
                    : ch
            )
        });
    };

    const handleQuestionUpdate = (
        chapterId: number,
        questionId: number,
        field: keyof Questions,
        value: any
    ): void => {
        if (!currentCourse) return;

        setCurrentCourse({
            ...currentCourse,
            chapters: currentCourse.chapters.map(ch =>
                ch.id === chapterId
                    ? {
                        ...ch,
                        questions: ch.questions.map(q =>
                            q.id === questionId ? { ...q, [field]: value } : q
                        )
                    }
                    : ch
            )
        });
    };

    const handleQuestionDelete = (chapterId: number, questionId: number): void => {
        if (!currentCourse) return;
        setCurrentCourse({
            ...currentCourse,
            chapters: currentCourse.chapters.map(ch =>
                ch.id === chapterId
                    ? {
                        ...ch,
                        questions: ch.questions.map(q =>
                            q.id === questionId
                                ? { ...q, isDeleted: true }
                                : q
                        )
                    }
                    : ch
            )
        });
    };


    useEffect(() => {
        if (!courseToSave) return;

        const save = async () => {
            setIsSaving(true); // disable button / show loader

            try {
                let savedCourseId = 0;

                // Save or Update Course 
                if (courseToSave.id && courseToSave.id > 0) {
                    savedCourseId = await updateCourse(
                        courseToSave.id,
                        courseToSave.title,
                        courseToSave.description,
                        courseToSave.languageId,
                        courseToSave.parentCourseId,
                        courseToSave.isOptional
                    );
                } else {
                    savedCourseId = await saveCourse(
                        courseToSave.title,
                        courseToSave.description,
                        courseToSave.languageId,
                        courseToSave.parentCourseId,
                        courseToSave.isOptional
                    );
                }

                if (!savedCourseId) { return }

                setSavedCourseId(savedCourseId);

                console.log("chapterDetails", courseToSave.chapters);

                //Upload embedded media 
                const { updatedChapters, thumbnailUrl } = await uploadEmbeddedMediaForChapters(
                    courseToSave.chapters,
                    savedCourseId,
                    uploadFileHook,
                    courseToSave.thumbnailFile
                );


                // if (!updatedChapters) { return }


                // Save or Update Chapters 
                if (courseToSave.id && courseToSave.id > 0) {
                    await updateChapter({
                        ...courseToSave,
                        id: savedCourseId,
                        chapters: updatedChapters,
                        thumbnailUrl,
                    });
                    console.log("Chapters updated");
                } else {
                    await saveChapter({
                        ...courseToSave,
                        id: savedCourseId,
                        chapters: updatedChapters,
                        thumbnailUrl,
                    });
                    console.log("Chapters saved");
                }

                // Everything succeeded
                console.log("Course fully saved with media and chapters!");
                await getInitialCourseList(); // refresh after all done
            } catch (err) {
                console.error("Failed to save course:", err);
                // Optionally show toast/alert:
                // toast.error("Failed to save course. Please try again.");
            } finally {
                setIsSaving(false); // enable button again
                setCourseToSave(null);
                setShowModal(false);
                setCurrentCourse(null);
            }
        };

        // Run save process
        save();
    }, [courseToSave]);

    const handleLanguageSelect = (lang: any) => {
        setSelectedLang(lang.id);
        getInitialCourseList(lang.id);
    };

    // if (listCourseState?.loading) return <LoadingScreen />

    return (
        <><PageMeta
            title="Tackling Tinnitus"
            description="This is the LMS e-learning website" />
            <PageBreadcrumb pageTitle={"Manage Course"} /><div className="space-y-6">
                <div className="min-h-screen bg-gray-50 px-6 py-1">
                    <div className="max-w-7xl mx-auto">
                        <div>
                            <Chip
                                data={chipData}
                                selectedValueId={selectedLang || undefined}
                                onSelect={handleLanguageSelect}
                            />

                            <div className="pb-6 flex items-center justify-end">
                                <button
                                    onClick={handleCreateCourse}
                                    className="flex items-center gap-2 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors text-sm"
                                >
                                    <Plus size={16} />
                                    Add Course
                                </button>
                            </div>

                        </div>

                        <div className="space-y-4">
                            {listCourseState.loading &&
                                <div className="flex items-center justify-center w-full h-full">
                                    <Loader />
                                </div>
                            }

                            {!languageState.loading && courseList.length === 0 && (
                                <div className="flex items-center justify-center py-10 text-gray-500 text-sm">
                                    No course added
                                </div>
                            )}
                            {courseList.map(course => (
                                <CourseCard
                                    key={course.id}
                                    course={course}
                                    onEdit={() => handleEditCourse(course)}
                                    onToggleExpand={() => setExpandedCourse(expandedCourse === course.id ? null : course.id)}
                                    isExpanded={expandedCourse === course.id}
                                    onDelete={() => { setIsDeleteCourse(course), setIsDialogOpen(true) }}
                                />
                            ))}
                        </div>

                        {showModal && currentCourse && languageList.length > 0 && (
                            <CourseModal
                                course={currentCourse}
                                language={languageList}
                                baseCourse={baseCourseList}
                                onClose={() => {
                                    setShowModal(false);
                                    setCurrentCourse(null);
                                }}
                                onSave={handleSaveCourse}
                                onCourseChange={setCurrentCourse}
                                onChapterAdd={handleChapterAdd}
                                onChapterUpdate={handleChapterUpdate}
                                onChapterDelete={handleChapterDelete}
                                onQuestionAdd={handleQuestionAdd}
                                onQuestionUpdate={handleQuestionUpdate}
                                onQuestionDelete={handleQuestionDelete}
                                // onDeleteVideo={handleChapterVideoDel}
                                isSaving={isSaving}
                            />
                        )}
                    </div>
                </div>
                <ConfirmDialog
                    isOpen={isDialogOpen}
                    title="Delete Confirmation"
                    message="Are you sure you want to delete this item?"
                    onConfirm={handleDeleteCourse}
                    onCancel={() => { setIsDialogOpen(false) }}
                />

                {/* {listCourseState?.loading &&
                    <LoadingScreen />
                } */}

            </div></>
    );
};

export default CourseManagement;
