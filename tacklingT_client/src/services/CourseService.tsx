
import { useCallback, useState } from "react";
import { Course } from "../model/course";
import { useToast } from "../context/ToastContext";
import { deleteChapter, deleteCourse, getBaseCourseList, listCourse, listPCourseByLang, saveChapter, saveCourse, updateChapter, updateCourse } from "./api/Apis";

export const getBaseCourse = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [data, setData] = useState<Course[] | []>([]);
  const { addToast } = useToast();

  const baseCourseList = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await getBaseCourseList();
      setData(response?.data);
      // addToast(response?.message, "info")
    } catch (err: any) {
      setError(err.message);
      // addToast("Somthing went Wrong", "error");
    } finally {
      setLoading(false);
    }
  }, []);

  const baseCourseState = { loading, error, data };

  return [baseCourseState, baseCourseList] as const;
};

export const getSaveCourse = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [data, setData] = useState<number>();
  const { addToast } = useToast();

  const courseData = useCallback(async (title: string, description: string, language_id: number, parent_course_id: number, isOptional: boolean) => {
    setLoading(true);
    setError(null);
    try {
      const response = await saveCourse(title, description, language_id, parent_course_id, isOptional);
      setData(response?.data);
      // addToast(response?.message, "info")
      return response?.data;
    } catch (err: any) {
      setError(err.message);
      // addToast("Somthing went Wrong", "error");
    } finally {
      setLoading(false);
    }
  }, []);

  const saveCourseState = { loading, error, data };

  return [saveCourseState, courseData] as const;
};

export const getListCourse = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [data, setData] = useState<Course[] | []>([]);
  const { addToast } = useToast();

  const courseList = useCallback(async (languageId: any) => {
    setLoading(true);
    setError(null);
    try {
      const response = await listCourse(languageId);
      setData(response?.data);
      console.log(response.data);

      // addToast(response?.message, "info")
    } catch (err: any) {
      setError(err.message);
      // addToast("Somthing went Wrong", "error");
    } finally {
      setLoading(false);
    }
  }, []);

  const listCourseState = { loading, error, data };

  return [listCourseState, courseList] as const;
};

export const getUpdateCourse = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [data, setData] = useState<number>();
  const { addToast } = useToast();

  const courseData = useCallback(async (courseId: any, title: any, description: any, language_id: number, parent_course_id: number, isOptional: boolean) => {
    setLoading(true);
    setError(null);
    try {
      const response = await updateCourse(courseId, title, description, language_id, parent_course_id, isOptional);
      setData(response?.data);
      // addToast(response?.message, "info")
      return response?.data;
    } catch (err: any) {
      setError(err.message);
      // addToast("Somthing went Wrong", "error");
    } finally {
      setLoading(false);
    }
  }, []);

  const updateCourseState = { loading, error, data };

  return [updateCourseState, courseData] as const;
};

export const getDeleteCourse = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [data, setData] = useState<any>();
  const { addToast } = useToast();

  const delCourse = useCallback(async (courseId: number) => {
    setLoading(true);
    setError(null);
    try {
      const response = await deleteCourse(courseId);
      setData(response?.data);
      addToast(response?.message, "success")
    } catch (err: any) {
      setError(err.message);
      addToast("Somthing went Wrong", "error");
    } finally {
      setLoading(false);
    }
  }, []);

  const deleteCourseState = { loading, error, data };

  return [deleteCourseState, delCourse] as const;
};

export const getSaveChapter = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [data, setData] = useState<number>();
  const { addToast } = useToast();

  const chapter = useCallback(async (course: Course) => {
    setLoading(true);
    setError(null);
    try {
      const response = await saveChapter(course);
      setData(response?.data);
      addToast(response?.message, "success")
      return response?.data;
    } catch (err: any) {
      setError(err.message);
      addToast("Somthing went Wrong", "error");
    } finally {
      setLoading(false);
    }
  }, []);

  const saveChapterState = { loading, error, data };

  return [saveChapterState, chapter] as const;
};

export const getUpdateChapter = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [data, setData] = useState<number>();
  const { addToast } = useToast();

  const chapter = useCallback(async (course: Course) => {
    setLoading(true);
    setError(null);
    try {
      const response = await updateChapter(course);
      setData(response?.data);
      addToast(response?.message, "success")
      return response?.data;
    } catch (err: any) {
      setError(err.message);
      addToast("Somthing went Wrong", "error");
    } finally {
      setLoading(false);
    }
  }, []);

  const updateChapterState = { loading, error, data };

  return [updateChapterState, chapter] as const;
};

export const getPCourseByLang = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [data, setData] = useState<any[]>([]);
  const { addToast } = useToast();

  const lang = useCallback(async (parentCourseId: any) => {
    setLoading(true);
    setError(null);
    try {
      const response = await listPCourseByLang(parentCourseId);
      setData(response?.data);
      // addToast(response?.message, "success")
      return response?.data;
    } catch (err: any) {
      setError(err.message);
      // addToast("Somthing went Wrong", "error");
    } finally {
      setLoading(false);
    }
  }, []);

  const listPLangState = { loading, error, data };

  return [listPLangState, lang] as const;
};

export const getDeleteChapter = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [data, setData] = useState<any>();
  const { addToast } = useToast();

  const delChapter = useCallback(async (chapterId: number) => {
    setLoading(true);
    setError(null);
    try {
      const response = await deleteChapter(chapterId);
      setData(response?.data);
      addToast(response?.message, "success")
    } catch (err: any) {
      setError(err.message);
      addToast("Somthing went Wrong", "error");
    } finally {
      setLoading(false);
    }
  }, []);

  const deleteChapterState = { loading, error, data };

  return [deleteChapterState, delChapter] as const;
};