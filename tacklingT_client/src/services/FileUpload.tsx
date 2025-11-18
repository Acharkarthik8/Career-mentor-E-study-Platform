import { useState, useCallback } from "react";
import { useToast } from "../context/ToastContext";
import { uploadFile } from "./api/Apis";
import { FileUploadRes } from "../model/FileUploadRes";

export const getUploadFile = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [data, setData] = useState<FileUploadRes>();
  const { addToast } = useToast();

  const res = useCallback(async (file: any, filePath: any, courseId: any) => {
    setLoading(true);
    setError(null);
    try {
      console.log("file", file);
      
      const response = await uploadFile(file, filePath, courseId);
      setData(response?.data);
      console.log("response", response?.data);

      // addToast(response?.message, "info")
      return response?.data;
    } catch (err: any) {
      setError(err.message);
      // addToast("Somthing went Wrong", "error");
    } finally {
      setLoading(false);
    }
  }, []);

  const fileUploadState = { loading, error, data };

  return [fileUploadState, res] as const;
};