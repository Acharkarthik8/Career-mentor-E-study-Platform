import axios, { InternalAxiosRequestConfig, AxiosResponse } from "axios";
import {
  getAuthToken,
  removeAuthToken,
  removeUser,
  setAuthToken,
  setRefreshToken,
  setUser,
} from "../../utils/LocalStorageUtil";
import { camelizeKeys } from "humps";
import { BASE_URL } from "../api/AxiosHelper";
import { X_AUTH_REFRESH_TOKEN, X_AUTH_TOKEN } from "../../constants/Constants";
import { toast } from "react-toastify";
import { LOGIN, REGISTER, GET_LANGUAGE } from "../../constants/ApiConst";
import { extractToken } from '../../utils/JwtUtils'

const OPEN_URL_LIST: string[] = [LOGIN, REGISTER, GET_LANGUAGE];
const AUTHENTICATE: string = LOGIN;

export const destroyToken = () => {
  removeAuthToken();
  removeUser();
};

interface ApiError {
  response?: {
    data?: {
      message?: string;
    };
  };
}

const handleServerError = (error: ApiError): Error | ApiError => {
  const message = error?.response?.data?.message;
  if (message) {
    toast.error(message);
    return new Error(message);
  }
  toast.error("An unexpected error occurred.");
  return error;
};

// Helper function to check if data is FormData
const isFormData = (data: any): boolean => {
  return data instanceof FormData ||
    (data && data.constructor && data.constructor.name === 'FormData') ||
    (data && typeof data.append === 'function' && typeof data.delete === 'function');
};

const createRequestInterceptor = (): void => {
  axios.interceptors.request.use(
    (config: InternalAxiosRequestConfig): InternalAxiosRequestConfig => {
      // console.log("REQUEST INTERCEPTOR");
      // console.log("URL:", config.url);
      // console.log("Data:", config.data);
      // console.log("Is FormData?:", isFormData(config.data));

      const token: string | null = getAuthToken();

      if (
        config.url &&
        !OPEN_URL_LIST.includes(config.url.replace(BASE_URL, "")) &&
        token
      ) {
        config.headers["Authorization"] = `Bearer ${token}`;
      }

      // CRITICAL: Only set Content-Type for non-FormData requests
      if (!isFormData(config.data)) {
        config.headers["Content-Type"] = "application/json";
      } else {
        // Remove Content-Type header to let browser set it with boundary
        delete config.headers["Content-Type"];
        console.log("FormData detected - Content-Type removed");
      }

      // console.log("Final headers:", config.headers);
      return config;
    },
    (error) => {
      console.error("Request interceptor error:", error);
      return Promise.reject(error);
    }
  );
};

const createResponseInterceptor = (): void => {
  const interceptor = axios.interceptors.response.use(
    async (response: AxiosResponse): Promise<any> => {
      const { config, data, headers } = response;

      if (!config || !data) {
        return Promise.reject(new Error("Something went wrong"));
      }

      let responseData = data;

      // Don't camelize if the request was FormData
      const wasFormDataRequest = isFormData(config.data);

      if (
        !wasFormDataRequest &&
        config.url &&
        config.url.replace(BASE_URL, "").split("?")[0] !== "complaintFlow"
      ) {
        responseData = camelizeKeys(data);
      }

      const successMethods = ["POST", "PUT", "DELETE"];

      if (
        successMethods.includes(config.method?.toUpperCase() || "") &&
        data?.status === 0 &&
        data?.message
      ) {
        toast.success(data.message);
      }

      if (data?.status !== 0 && data?.message) {
        toast.error(data.message);
        return Promise.reject(new Error(data.message));
      }

      if (
        config.url?.replace(BASE_URL, "") === AUTHENTICATE &&
        data?.status === 0
      ) {
        setUser(responseData?.data);
        if (headers) {
          setAuthToken(extractToken(headers[X_AUTH_TOKEN.toLowerCase()]));
          setRefreshToken(extractToken(headers[X_AUTH_REFRESH_TOKEN.toLowerCase()]));
        }
      }
      return Promise.resolve(responseData);
    },
    async (error) => {
      console.error(error);

      const originalRequestUrl = error?.response?.config?.url?.replace(
        BASE_URL,
        ""
      );

      if (
        error?.response?.status !== 401 ||
        originalRequestUrl === AUTHENTICATE
      ) {
        return Promise.reject(handleServerError(error));
      }

      destroyToken();
      window.location.href = "/";

      axios.interceptors.response.eject(interceptor);

      try {
        const res = await axios.post(`${BASE_URL}api/auth/refresh-token`, null);
        setAuthToken(res.data.data);
        createResponseInterceptor();
        return await axios(error.response.config);
      } catch (voError: any) {
        destroyToken();
        createResponseInterceptor();
        return Promise.reject(handleServerError(voError));
      }
    }
  );
};

createRequestInterceptor();
createResponseInterceptor();