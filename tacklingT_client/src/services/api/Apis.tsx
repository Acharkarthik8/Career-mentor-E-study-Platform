import { AxiosResponse } from "axios";
import { httpFileUpload, httpGet, httpPost, httpPut } from "./AxiosHelper";
import { LoginRequest } from "../../model/LoginRequest";
import { RegisterRequest } from "../../model/RegisterRequest";
import { ChangePasswordBody } from "../../model/ChangePasswordReq";
import {
  LOGIN, REGISTER, GET_LANGUAGE, GET_COUNTRY, GET_STATE, GET_CITY, UPDATE_COUNTRY, UPDATE_STATE, UPDATE_CITY,
  UPDATE_LANGUAGE, DELETE_COUNTRY, DELETE_STATE, DELETE_CITY, ADD_COUNTRY, ADD_STATE, ADD_CITY, ADD_LANGUAGE, DELETE_LANGUAGE,
  GET_ALL_USER, DELETE_USER, ADD_USER, UPDATE_USER, GET_ROLES, GET_BASE_COURSE,
  UPLOAD_FILE,
  SAVE_COURSE,
  LIST_COURSE,
  UPDATE_COURSE,
  DELETE_COURSE,
  SAVE_CHAPTER,
  UPDATE_CHAPTER,
  GET_P_COURSE_BY_LANG,
  DELETE_CHAPTER,
  SAVE_ANSWERS,
  GET_ANSWERS,
  SAVE_READING,
  GET_READING,
  GET_WORKSHEET,
  GET_DASHBOARD_DATA,
  GET_COURSE_FILMS
} from "../../constants/ApiConst"
import { Course } from "../../model/course";
import { UserAnswer } from "../../model/UserAnswer";
import { UserReading } from "../../model/UserReading";

// Login function
export const login = async (body: LoginRequest): Promise<any> => {
  try {
    const response: AxiosResponse<any> = await httpPost({
      path: LOGIN,
      body: body,
    });
    if (response) {
      return response;
    } else {
      throw new Error("Login failed");
    }
  } catch (error: any) {
    throw new Error(error.message || "An error occurred during login");
  }
};

// Register function
export const register = async (formData: RegisterRequest): Promise<any> => {
  try {
    const response: AxiosResponse<any> = await httpPost({
      path: REGISTER,
      body: formData,
    });

    return response;
  } catch (error: any) {
    throw new Error("Network response was not ok");
  }
};

export const changePassword = async (
  body: ChangePasswordBody
): Promise<any> => {
  try {
    const response: AxiosResponse<any> = await httpPost({
      path: "api/auth/change-password",
      body: body,
    });

    return response.data;
  } catch (error: any) {
    throw new Error("Network response was not ok");
  }
};

export const forgotPassword = async (email: string): Promise<any> => {
  try {
    const response: AxiosResponse<any> = await httpPost({
      path: "api/auth/forgot-password",
      body: email,
    });

    return response.data;
  } catch (error: any) {
    throw new Error("Network response was not ok");
  }
};

export const doLogout = async (): Promise<any> => {
  try {
    const response: AxiosResponse<any> = await httpGet({
      path: "api/auth/do-logout",
    });

    return response;
  } catch (error: any) {
    throw new Error("Network response was not ok");
  }
};

export const getLanguages = async (): Promise<any> => {
  try {
    const response: AxiosResponse<any> = await httpGet({
      path: GET_LANGUAGE,
    });
    if (response) {
      return response;
    } else {
      throw new Error("Somthing went wrong");
    }
  } catch (error: any) {
    throw new Error(error.message || "Network response was not ok");
  }
};

export const getCountries = async (): Promise<any> => {
  try {
    const response: AxiosResponse<any> = await httpGet({
      path: GET_COUNTRY,
    });
    if (response) {
      return response;
    } else {
      throw new Error("Somthing went wrong");
    }
  } catch (error: any) {
    throw new Error(error.message || "Network response was not ok");
  }
};

export const getStates = async (): Promise<any> => {
  try {
    const response: AxiosResponse<any> = await httpGet({
      path: GET_STATE,
    });
    if (response) {
      return response;
    } else {
      throw new Error("Somthing went wrong");
    }
  } catch (error: any) {
    throw new Error(error.message || "Network response was not ok");
  }
};

export const getCities = async (): Promise<any> => {
  try {
    const response: AxiosResponse<any> = await httpGet({
      path: GET_CITY,
    });
    if (response) {
      return response;
    } else {
      throw new Error("Somthing went wrong");
    }
  } catch (error: any) {
    throw new Error(error.message || "Network response was not ok");
  }
};


export const updateCountry = async (countryName: any, countryId: any): Promise<any> => {
  try {
    const response: AxiosResponse<any> = await httpPut({
      path: UPDATE_COUNTRY, body: { countryName }, pathParams: { countryId }
    });
    if (response) {
      return response;
    } else {
      throw new Error("Somthing went wrong");
    }
  } catch (error: any) {
    throw new Error(error.message || "Network response was not ok");
  }
};


export const updateState = async (stateName: any, stateId: any): Promise<any> => {
  try {
    const response: AxiosResponse<any> = await httpPut({
      path: UPDATE_STATE, body: { stateName }, pathParams: { stateId }
    });
    if (response) {
      return response;
    } else {
      throw new Error("Somthing went wrong");
    }
  } catch (error: any) {
    throw new Error(error.message || "Network response was not ok");
  }
};

export const updateCity = async (cityName: any, cityId: any): Promise<any> => {
  try {
    const response: AxiosResponse<any> = await httpPut({
      path: UPDATE_CITY, body: { cityName }, pathParams: { cityId }
    });
    if (response) {
      return response;
    } else {
      throw new Error("Somthing went wrong");
    }
  } catch (error: any) {
    throw new Error(error.message || "Network response was not ok");
  }
};

export const updateLanguage = async (languageName: any, languageCode: any, languageId: any): Promise<any> => {
  try {
    const response: AxiosResponse<any> = await httpPut({
      path: UPDATE_LANGUAGE, body: { languageName, languageCode }, pathParams: { languageId }
    });
    if (response) {
      return response;
    } else {
      throw new Error("Somthing went wrong");
    }
  } catch (error: any) {
    throw new Error(error.message || "Network response was not ok");
  }
};

export const deleteCountry = async (countryId: any): Promise<any> => {
  try {
    const response: AxiosResponse<any> = await httpPut({
      path: DELETE_COUNTRY, pathParams: { countryId }
    });
    if (response) {
      return response;
    } else {
      throw new Error("Somthing went wrong");
    }
  } catch (error: any) {
    throw new Error(error.message || "Network response was not ok");
  }
};

export const deleteState = async (stateId: any): Promise<any> => {
  try {
    const response: AxiosResponse<any> = await httpPut({
      path: DELETE_STATE, pathParams: { stateId }
    });
    if (response) {
      return response;
    } else {
      throw new Error("Somthing went wrong");
    }
  } catch (error: any) {
    throw new Error(error.message || "Network response was not ok");
  }
};

export const deleteCity = async (cityId: any): Promise<any> => {
  try {
    const response: AxiosResponse<any> = await httpPut({
      path: DELETE_CITY, pathParams: { cityId }
    });
    if (response) {
      return response;
    } else {
      throw new Error("Somthing went wrong");
    }
  } catch (error: any) {
    throw new Error(error.message || "Network response was not ok");
  }
};


export const deleteLanguage = async (languageId: any): Promise<any> => {
  try {
    const response: AxiosResponse<any> = await httpPut({
      path: DELETE_LANGUAGE, pathParams: { languageId }
    });
    if (response) {
      return response;
    } else {
      throw new Error("Somthing went wrong");
    }
  } catch (error: any) {
    throw new Error(error.message || "Network response was not ok");
  }
};

export const addCountry = async (countryName: any): Promise<any> => {
  try {
    const response: AxiosResponse<any> = await httpPost({
      path: ADD_COUNTRY, body: { countryName }
    });
    if (response) {
      return response;
    } else {
      throw new Error("Somthing went wrong");
    }
  } catch (error: any) {
    throw new Error(error.message || "Network response was not ok");
  }
};

export const addState = async (stateName: any): Promise<any> => {
  try {
    const response: AxiosResponse<any> = await httpPost({
      path: ADD_STATE, body: { stateName }
    });
    if (response) {
      return response;
    } else {
      throw new Error("Somthing went wrong");
    }
  } catch (error: any) {
    throw new Error(error.message || "Network response was not ok");
  }
};

export const addCity = async (cityName: any): Promise<any> => {
  try {
    const response: AxiosResponse<any> = await httpPost({
      path: ADD_CITY, body: { cityName }
    });
    if (response) {
      return response;
    } else {
      throw new Error("Somthing went wrong");
    }
  } catch (error: any) {
    throw new Error(error.message || "Network response was not ok");
  }
};

export const addLanguage = async (lName: any, lCode: any): Promise<any> => {
  try {
    const response: AxiosResponse<any> = await httpPost({
      path: ADD_LANGUAGE, body: { lName, lCode }
    });
    if (response) {
      return response;
    } else {
      throw new Error("Somthing went wrong");
    }
  } catch (error: any) {
    throw new Error(error.message || "Network response was not ok");
  }
};

export const getAllUsers = async (): Promise<any> => {
  try {
    const response: AxiosResponse<any> = await httpGet({
      path: GET_ALL_USER
    });
    if (response) {
      return response;
    } else {
      throw new Error("Somthing went wrong");
    }
  } catch (error: any) {
    throw new Error(error.message || "Network response was not ok");
  }
};

export const deleteUser = async (userId: any): Promise<any> => {
  try {
    const response: AxiosResponse<any> = await httpPut({
      path: DELETE_USER, pathParams: { userId }
    });
    if (response) {
      return response;
    } else {
      throw new Error("Somthing went wrong");
    }
  } catch (error: any) {
    throw new Error(error.message || "Network response was not ok");
  }
};

export const addUser = async (userName: any, email: any, phoneNumber: any, password: any, roleId: any, languageId: number): Promise<any> => {
  try {
    const userInfo = { userName, email, phoneNumber, password, roleId, languageId }
    const response: AxiosResponse<any> = await httpPost({

      path: ADD_USER, body: userInfo
    });
    if (response) {
      return response;
    } else {
      throw new Error("Somthing went wrong");
    }
  } catch (error: any) {
    throw new Error(error.message || "Network response was not ok");
  }
};


export const updateUser = async (userId: any, userName: any, email: any, phoneNumber: any, roleId: any, isActive: any, languageId: number): Promise<any> => {
  try {
    const response: AxiosResponse<any> = await httpPut({

      path: UPDATE_USER, body: { userName, email, phoneNumber, roleId, isActive, languageId }, pathParams: { userId }
    });
    if (response) {
      return response;
    } else {
      throw new Error("Somthing went wrong");
    }
  } catch (error: any) {
    throw new Error(error.message || "Network response was not ok");
  }
};

export const getRoles = async (): Promise<any> => {
  try {

    const response: AxiosResponse<any> = await httpGet({
      path: GET_ROLES
    });
    if (response) {
      return response;
    } else {
      throw new Error("Somthing went wrong");
    }
  } catch (error: any) {
    throw new Error(error.message || "Network response was not ok");
  }
};

export const getBaseCourseList = async (): Promise<any> => {
  try {

    const response: AxiosResponse<any> = await httpGet({
      path: GET_BASE_COURSE
    });
    if (response) {
      return response;
    } else {
      throw new Error("Somthing went wrong");
    }
  } catch (error: any) {
    throw new Error(error.message || "Network response was not ok");
  }
};

export const uploadFile = async (file: File, filePath: string, courseId: number): Promise<any> => {
  try {
    console.log("File Upload");

    const response: AxiosResponse<any> = await httpFileUpload({
      path: UPLOAD_FILE,
      file: file,
      extraData: { filePath: filePath, courseId: courseId }
    });
    if (response) {
      return response;
    } else {
      throw new Error("Somthing went wrong");
    }
  } catch (error: any) {
    throw new Error(error.message || "Network response was not ok");
  }
};

export const saveCourse = async (title: string, description: string, language_id: number, parent_course_id: number, isOptional: boolean): Promise<any> => {
  try {

    const response: AxiosResponse<any> = await httpPost({
      path: SAVE_COURSE,
      body: { title, description, language_id, parent_course_id, isOptional }
    });
    if (response) {
      return response;
    } else {
      throw new Error("Somthing went wrong");
    }
  } catch (error: any) {
    throw new Error(error.message || "Network response was not ok");
  }
};

export const listCourse = async (languageId: any): Promise<any> => {
  try {

    const response: AxiosResponse<any> = await httpPost({
      path: LIST_COURSE,
      body: { languageId }
    });
    if (response) {
      return response;
    } else {
      throw new Error("Somthing went wrong");
    }
  } catch (error: any) {
    throw new Error(error.message || "Network response was not ok");
  }
};


export const updateCourse = async (courseId: any, title: any, description: any, language_id: number, parent_course_id: number, isOptional: boolean): Promise<any> => {
  try {

    const response: AxiosResponse<any> = await httpPost({
      path: UPDATE_COURSE,
      queryParams: null,
      body: { courseId, title, description, language_id, parent_course_id, isOptional }
    });
    if (response) {
      return response;
    } else {
      throw new Error("Somthing went wrong");
    }
  } catch (error: any) {
    throw new Error(error.message || "Network response was not ok");
  }
};

export const deleteCourse = async (courseId: number): Promise<any> => {
  try {

    const response: AxiosResponse<any> = await httpPut({
      path: DELETE_COURSE,
      pathParams: { courseId },
    });
    if (response) {
      return response;
    } else {
      throw new Error("Somthing went wrong");
    }
  } catch (error: any) {
    throw new Error(error.message || "Network response was not ok");
  }
};

export const saveChapter = async (course: Course): Promise<any> => {
  try {

    const response: AxiosResponse<any> = await httpPost({
      path: SAVE_CHAPTER,
      body: course
    });
    if (response) {
      return response;
    } else {
      throw new Error("Somthing went wrong");
    }
  } catch (error: any) {
    throw new Error(error.message || "Network response was not ok");
  }
};

export const updateChapter = async (course: Course): Promise<any> => {
  try {

    const response: AxiosResponse<any> = await httpPost({
      path: UPDATE_CHAPTER,
      body: course
    });
    if (response) {
      return response;
    } else {
      throw new Error("Somthing went wrong");
    }
  } catch (error: any) {
    throw new Error(error.message || "Network response was not ok");
  }
};

export const listPCourseByLang = async (parentCourseId: any): Promise<any> => {
  try {

    const response: AxiosResponse<any> = await httpPost({
      path: GET_P_COURSE_BY_LANG,
      body: { parentCourseId }
    });
    if (response) {
      return response;
    } else {
      throw new Error("Somthing went wrong");
    }
  } catch (error: any) {
    throw new Error(error.message || "Network response was not ok");
  }
};

export const deleteChapter = async (chapterId: number): Promise<any> => {
  try {

    const response: AxiosResponse<any> = await httpPut({
      path: DELETE_CHAPTER,
      pathParams: { chapterId },
    });
    if (response) {
      return response;
    } else {
      throw new Error("Somthing went wrong");
    }
  } catch (error: any) {
    throw new Error(error.message || "Network response was not ok");
  }
};

export const saveAnswer = async (answer: UserAnswer): Promise<any> => {
  try {

    const response: AxiosResponse<any> = await httpPost({
      path: SAVE_ANSWERS,
      body: answer
    });
    if (response) {
      return response;
    } else {
      throw new Error("Somthing went wrong");
    }
  } catch (error: any) {
    throw new Error(error.message || "Network response was not ok");
  }
};

export const updateAnswer = async (answer: UserAnswer): Promise<any> => {
  try {

    const response: AxiosResponse<any> = await httpPost({
      path: UPDATE_CHAPTER,
      body: answer
    });
    if (response) {
      return response;
    } else {
      throw new Error("Somthing went wrong");
    }
  } catch (error: any) {
    throw new Error(error.message || "Network response was not ok");
  }
};

export const userAnswerById = async (chapterId: any): Promise<any> => {
  try {

    const response: AxiosResponse<any> = await httpGet({
      path: GET_ANSWERS,
      queryParams: { chapterId }
    });
    if (response) {
      return response;
    } else {
      throw new Error("Somthing went wrong");
    }
  } catch (error: any) {
    throw new Error(error.message || "Network response was not ok");
  }
};

export const saveReadingProgress = async (reading: UserReading): Promise<any> => {
  try {

    const response: AxiosResponse<any> = await httpPost({
      path: SAVE_READING,
      body: reading
    });
    if (response) {
      return response;
    } else {
      throw new Error("Somthing went wrong");
    }
  } catch (error: any) {
    throw new Error(error.message || "Network response was not ok");
  }
};

export const ListReadingProgress = async (): Promise<any> => {
  try {

    const response: AxiosResponse<any> = await httpGet({
      path: GET_READING,
    });
    if (response) {
      return response;
    } else {
      throw new Error("Somthing went wrong");
    }
  } catch (error: any) {
    throw new Error(error.message || "Network response was not ok");
  }
};

export const ListUserWorkSheet = async (): Promise<any> => {
  try {

    const response: AxiosResponse<any> = await httpGet({
      path: GET_WORKSHEET,
    });
    if (response) {
      return response;
    } else {
      throw new Error("Somthing went wrong");
    }
  } catch (error: any) {
    throw new Error(error.message || "Network response was not ok");
  }
};

export const ListDashboardData = async (): Promise<any> => {
  try {

    const response: AxiosResponse<any> = await httpGet({
      path: GET_DASHBOARD_DATA,
    });
    if (response) {
      return response;
    } else {
      throw new Error("Somthing went wrong");
    }
  } catch (error: any) {
    throw new Error(error.message || "Network response was not ok");
  }
};

export const listCourseFilms = async (): Promise<any> => {
  try {

    const response: AxiosResponse<any> = await httpGet({
      path: GET_COURSE_FILMS,
    });
    if (response) {
      return response;
    } else {
      throw new Error("Somthing went wrong");
    }
  } catch (error: any) {
    throw new Error(error.message || "Network response was not ok");
  }
};



