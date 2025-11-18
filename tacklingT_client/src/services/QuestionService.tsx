import { useState, useCallback } from "react";
import { useToast } from "../context/ToastContext";
import { saveAnswer, updateAnswer, userAnswerById } from "./api/Apis";
import { UserAnswer } from "../model/UserAnswer";

export const getSaveAnswer = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [data, setData] = useState<number>();
  const { addToast } = useToast();

  const answerId = useCallback(async (answer: UserAnswer | any) => {
    setLoading(true);
    setError(null);
    try {
      const response = await saveAnswer(answer);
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

  const saveAnswerState = { loading, error, data };

  return [saveAnswerState, answerId] as const;
};

export const getUpdateAnswer = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [data, setData] = useState<number>();
  const { addToast } = useToast();

  const answerId = useCallback(async (answer: UserAnswer) => {
    setLoading(true);
    setError(null);
    try {
      const response = await updateAnswer(answer);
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

  const updateAnswerState = { loading, error, data };

  return [updateAnswerState, answerId] as const;
};

export const getUserAnswer = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [data, setData] = useState<UserAnswer[]>([]);
  const { addToast } = useToast();

  const answerData = useCallback(async (chapterId:any) => {
    setLoading(true);
    setError(null);
    try {
      const response = await userAnswerById(chapterId)
      setData(response?.data);
      // addToast(response?.message, "success")
      return response?.data;
    } catch (err: any) {
      setError(err.message);
      addToast("Somthing went Wrong", "error");
    } finally {
      setLoading(false);
    }
  }, []);

  const userAnswerState = { loading, error, data };

  return [userAnswerState, answerData] as const;
};