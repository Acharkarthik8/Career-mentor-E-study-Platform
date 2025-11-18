import { useState, useCallback } from "react";
import { useToast } from "../context/ToastContext";
import { deleteChapter, listCourseFilms, ListDashboardData, ListReadingProgress, ListUserWorkSheet, saveReadingProgress } from "./api/Apis";
import { UserReading } from "../model/UserReading";
import { UserProgress } from "../model/UserProgress";
import { QuestionsWithAnswers } from "../model/QuestionWithAnswer";
import { DashboardData } from "../model/DashboardData";
import { CourseFilm } from "../model/CourseFilm";

export const getSaveReadingProgress = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [data, setData] = useState<any>();
  const { addToast } = useToast();

  const readingId = useCallback(async (reading:UserReading) => {
    setLoading(true);
    setError(null);
    try {
      const response = await saveReadingProgress(reading);
      setData(response?.data);
      addToast(response?.message, "success")
    } catch (err: any) {
      setError(err.message);
      addToast("Somthing went Wrong", "error");
    } finally {
      setLoading(false);
    }
  }, []);

  const saveReadingProgressState = { loading, error, data };

  return [saveReadingProgressState, readingId] as const;
};

export const getReadingProgressList = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [data, setData] = useState<UserProgress[]>([]);
  const { addToast } = useToast();

  const reading = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await ListReadingProgress();
      setData(response?.data);
      // addToast(response?.message, "success")
    } catch (err: any) {
      setError(err.message);
      // addToast("Somthing went Wrong", "error");
    } finally {
      setLoading(false);
    }
  }, []);

  const listReadingProgressState = { loading, error, data };

  return [listReadingProgressState, reading] as const;
};

export const getUserWorkSheetList = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [data, setData] = useState<QuestionsWithAnswers[]>([]);
  const { addToast } = useToast();

  const workSheet = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await ListUserWorkSheet();
      setData(response?.data);
      // addToast(response?.message, "success")
    } catch (err: any) {
      setError(err.message);
      addToast("Somthing went Wrong", "error");
    } finally {
      setLoading(false);
    }
  }, []);

  const workSheetState = { loading, error, data };

  return [workSheetState, workSheet] as const;
};

export const getDashboardData = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [data, setData] = useState<DashboardData>();
  const { addToast } = useToast();

  const dashboard = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await ListDashboardData();
      setData(response?.data[0]);
      // addToast(response?.message, "success")
    } catch (err: any) {
      setError(err.message);
      addToast("Somthing went Wrong", "error");
    } finally {
      setLoading(false);
    }
  }, []);

  const dashboardState = { loading, error, data };

  return [dashboardState, dashboard] as const;
};

export const getCourseFilms = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [data, setData] = useState<CourseFilm[]>([]);
  const { addToast } = useToast();

  const films = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await listCourseFilms();
      setData(response?.data);
      // addToast(response?.message, "success")
    } catch (err: any) {
      setError(err.message);
      addToast("Somthing went Wrong", "error");
    } finally {
      setLoading(false);
    }
  }, []);

  const courseFilmState = { loading, error, data };

  return [courseFilmState, films] as const;
};