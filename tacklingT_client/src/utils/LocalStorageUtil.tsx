import { User } from "../model/User";

export const LSK_AUTH_TOKEN = "auth-token";
export const LSK_REFRESH_TOKEN = "refresh-token";
export const LSK_USER = "user";
export const LSK_AUTHENTICATE = "isAuthenticated";
export const LSK_USER_ROLE = "roleId";
export const LSK_USER_ID = "userId";
export const LSK_LANGUAGE_ID = "languageId";



export const setItem = (key: string, data: string): void => {
  localStorage.setItem(key, data);
}

export const getItem = (key: string): string | null => {
  return localStorage.getItem(key);
}

export const setAuthToken = (token: string): void => {
  localStorage.setItem(LSK_AUTH_TOKEN, token);
}

export const setRefreshToken = (refreshToken: string): void => {
  localStorage.setItem(LSK_REFRESH_TOKEN, refreshToken);
}

export const setUser = (data: object): void => {
  localStorage.setItem(LSK_USER, JSON.stringify(data));
}

export const setRoleId = (roleId: number): void => {
  localStorage.setItem(LSK_USER_ROLE, roleId.toString());
}

export const setIsAuthenticate = (isAuth: string): void => {
  localStorage.setItem(LSK_AUTHENTICATE, isAuth);
}

export const setUserId = (userId: number): void => {
  localStorage.setItem(LSK_USER_ID, userId.toString());
}

export const setLanguageId = (languageId: number): void => {
  localStorage.setItem(LSK_LANGUAGE_ID, languageId.toString());
}

export const getUser = (): Object | null => {
  const userData = localStorage.getItem(LSK_USER);
  return userData ? JSON.parse(userData) : null;
}


export const getAuthToken = (): string | null => {
  return localStorage.getItem(LSK_AUTH_TOKEN);
}

export const getRefreshToken = (): string | null => {
  return localStorage.getItem(LSK_REFRESH_TOKEN);
}

export const getRoleId = (): number => {
  const id = localStorage.getItem(LSK_USER_ROLE);
  return id ? parseInt(id) : 0;
}

export const getUserId = (): number => {
  const id = localStorage.getItem(LSK_USER_ID);
  return id ? parseInt(id) : 0;
}

export const getLanguageId = (): number => {
  const id = localStorage.getItem(LSK_LANGUAGE_ID);
  return id ? parseInt(id) : 0;
}

export const getIsAuthenticate = (): boolean => {
  const isAuth = localStorage.getItem(LSK_AUTHENTICATE);
  return isAuth ? (isAuth == 'true' ? true : false) : false;
}

export const removeUser = (): void => {
  localStorage.removeItem(LSK_USER);
}


export const removeAuthToken = (): void => {
  localStorage.removeItem(LSK_AUTH_TOKEN);
}

export const removeRoleId = (): void => {
  localStorage.removeItem(LSK_USER_ROLE);
}

export const removeIsAuth = (): void => {
  localStorage.removeItem(LSK_AUTHENTICATE);
}

export const removeLanguageId = (): void => {
  localStorage.removeItem(LSK_LANGUAGE_ID);
}

export const removeUserId = (): void => {
  localStorage.removeItem(LSK_USER_ID);
}