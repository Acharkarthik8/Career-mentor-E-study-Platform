import { useCallback, useState } from "react";
import { LoginRequest } from "../model/LoginRequest";
import {
  addCity,
  addCountry,
  addLanguage,
  addState,
  addUser,
  deleteCity,
  deleteCountry,
  deleteLanguage,
  deleteState,
  deleteUser,
  doLogout,
  getAllUsers,
  getCities,
  getCountries,
  getLanguages,
  getRoles,
  getStates,
  login,
  register,
  updateCity,
  updateCountry,
  updateLanguage,
  updateState,
  updateUser,
} from "./api/Apis";
import { APIResponse } from "../model/APIResponse";
import { RegisterRequest } from "../model/RegisterRequest";
import { LanguageBody } from "../model/LanguageBody";
import { Country } from "../model/Country";
import { States } from "../model/State";
import { City } from "../model/City";
import { useToast } from '../context/ToastContext'
import { User } from "../model/User";
// import { getRoleId } from "../../utils/LocalStorageUtil";
import { Role } from "../model/role";

export const useLogin = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [data, setData] = useState<APIResponse | null>(null);
  const { addToast } = useToast();

  const loginUser = useCallback(async (body: LoginRequest) => {
    setLoading(true);
    setError(null);
    try {
      const response = await login(body);
      setData(response);
      addToast(response?.message, "success")
      return response;
    } catch (err: any) {
      setError(err.message);
      addToast(err.message, "error");
    } finally {
      setLoading(false);
    }
  }, []);

  const loginState = { loading, error, data };

  return [loginState, loginUser] as const;
};

export const useLogOut = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [data, setData] = useState<APIResponse | null>(null);
  const { addToast } = useToast();

  const logoutUser = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await doLogout();
      setData(response);
      addToast(response?.message, "info")
    } catch (err: any) {
      setError(err.message);
      addToast("Somthing went Wrong", "error");
    } finally {
      setLoading(false);
    }
  }, []);

  const logoutState = { loading, error, data };

  return [logoutState, logoutUser] as const;
};

export const useRegister = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [data, setData] = useState<APIResponse | null>(null);
  const { addToast } = useToast();

  const userRegister = useCallback(async (body: RegisterRequest) => {
    setLoading(true);
    setError(null);
    try {
      const response = await register(body);
      setData(response);
      addToast(response?.message, "info")
    } catch (err: any) {
      setError(err.message);
      addToast("Somthing went Wrong", "error");
    } finally {
      setLoading(false);
    }
  }, []);

  const registerState = { loading, error, data };

  return [registerState, userRegister] as const;
};

export const getLanguagesList = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [data, setData] = useState<LanguageBody[] | []>([]);
  const { addToast } = useToast();

  const languageList = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await getLanguages();
      setData(response?.data);
      // addToast(response?.message, "info")
    } catch (err: any) {
      setError(err.message);
      // addToast("Somthing went Wrong", "error");
    } finally {
      setLoading(false);
    }
  }, []);

  const languageState = { loading, error, data };

  return [languageState, languageList] as const;
};

export const getCountryList = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [data, setData] = useState<Country[] | []>([]);
  const { addToast } = useToast();

  const countryList = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await getCountries();
      // addToast(response?.message, "info")
      setData(response?.data);
    } catch (err: any) {
      setError(err.message);
      // addToast("Somthing went Wrong", "error");
    } finally {
      setLoading(false);
    }
  }, []);

  const contryState = { loading, error, data };

  return [contryState, countryList] as const;
};


export const getStateList = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [data, setData] = useState<States[] | []>([]);
  const { addToast } = useToast();

  const stateList = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await getStates();
      setData(response?.data);
      // addToast(response?.message, "info")
    } catch (err: any) {
      setError(err.message);
      // addToast("Somthing went Wrong", "error");
    } finally {
      setLoading(false);
    }
  }, []);

  const stateState = { loading, error, data };

  return [stateState, stateList] as const;
};

export const getCityList = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [data, setData] = useState<City[] | []>([]);
  const { addToast } = useToast();

  const cityList = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await getCities();
      setData(response?.data);
      // addToast(response?.message, "info")
    } catch (err: any) {
      setError(err.message);
      // addToast("Somthing went Wrong", "error");
    } finally {
      setLoading(false);
    }
  }, []);

  const cityState = { loading, error, data };

  return [cityState, cityList] as const;
};


export const getUpdateCountry = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [data, setData] = useState<Country[] | []>([]);
  const { addToast } = useToast();

  const country = useCallback(async (countryName: any, countryId: any) => {
    setLoading(true);
    setError(null);
    try {
      const response = await updateCountry(countryName, countryId);
      setData(response?.data);
      addToast(response?.message, "success");
    } catch (err: any) {
      setError(err.message);
      addToast("Something went wrong", "error");
    } finally {
      setLoading(false);
    }
  }, []);

  const countryState = { loading, error, data };

  return [countryState, country] as const;
};

export const getUpdateState = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [data, setData] = useState<States[] | []>([]);
  const { addToast } = useToast();

  const state = useCallback(async (stateName: any, stateId: any) => {
    setLoading(true);
    setError(null);
    try {
      const response = await updateState(stateName, stateId);
      setData(response?.data);
      addToast(response?.message, "info")
    } catch (err: any) {
      setError(err.message);
      addToast("Somthing went Wrong", "error");
    } finally {
      setLoading(false);
    }
  }, []);

  const stateState = { loading, error, data };

  return [stateState, state] as const;
};

export const getUpdateCity = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [data, setData] = useState<City[] | []>([]);
  const { addToast } = useToast();

  const city = useCallback(async (cityName: any, cityId: any) => {
    setLoading(true);
    setError(null);
    try {
      const response = await updateCity(cityName, cityId);
      setData(response?.data);
      addToast(response?.message, "info")
    } catch (err: any) {
      setError(err.message);
      addToast("Somthing went Wrong", "error");
    } finally {
      setLoading(false);
    }
  }, []);

  const cityState = { loading, error, data };

  return [cityState, city] as const;
};

export const getAddCountry = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [data, setData] = useState<Country[] | []>([]);
  const { addToast } = useToast();

  const country = useCallback(async (countryName: any) => {
    setLoading(true);
    setError(null);
    try {
      const response = await addCountry(countryName);
      setData(response?.data);
      addToast(response?.message, "info")
    } catch (err: any) {
      setError(err.message);
      addToast("Somthing went Wrong", "error");
    } finally {
      setLoading(false);
    }
  }, []);

  const countryAddState = { loading, error, data };

  return [countryAddState, country] as const;
};

export const getAddState = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [data, setData] = useState<States[] | []>([]);
  const { addToast } = useToast();

  const state = useCallback(async (stateName: any) => {
    setLoading(true);
    setError(null);
    try {
      const response = await addState(stateName);
      setData(response?.data);
      addToast(response?.message, "info")
    } catch (err: any) {
      setError(err.message);
      addToast("Somthing went Wrong", "error");
    } finally {
      setLoading(false);
    }
  }, []);

  const stateAddState = { loading, error, data };

  return [stateAddState, state] as const;
};

export const getAddCity = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [data, setData] = useState<City[] | []>([]);
  const { addToast } = useToast();

  const city = useCallback(async (cityName: any) => {
    setLoading(true);
    setError(null);
    try {
      const response = await addCity(cityName);
      setData(response?.data);
      addToast(response?.message, "info")
    } catch (err: any) {
      setError(err.message);
      addToast("Somthing went Wrong", "error");
    } finally {
      setLoading(false);
    }
  }, []);

  const cityAddState = { loading, error, data };

  return [cityAddState, city] as const;
};

export const getAddLanguage = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [data, setData] = useState<LanguageBody[] | []>([]);
  const { addToast } = useToast();

  const lang = useCallback(async (lName: any, lCode: any) => {
    setLoading(true);
    setError(null);
    try {
      const response = await addLanguage(lName, lCode);
      setData(response?.data);
      addToast(response?.message, "info")
    } catch (err: any) {
      setError(err.message);
      addToast("Somthing went Wrong", "error");
    } finally {
      setLoading(false);
    }
  }, []);

  const langState = { loading, error, data };

  return [langState, lang] as const;
};

export const getDeleteCountry = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [data, setData] = useState<Country[] | []>([]);
  const { addToast } = useToast();

  const country = useCallback(async (countryId: any) => {
    setLoading(true);
    setError(null);
    try {
      const response = await deleteCountry(countryId);
      setData(response?.data);
      addToast(response?.message, "info")
    } catch (err: any) {
      setError(err.message);
      addToast("Somthing went Wrong", "error");
    } finally {
      setLoading(false);
    }
  }, []);

  const delCountryState = { loading, error, data };

  return [delCountryState, country] as const;
};

export const getDeleteCity = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [data, setData] = useState<City[] | []>([]);
  const { addToast } = useToast();

  const city = useCallback(async (cityId: any) => {
    setLoading(true);
    setError(null);
    try {
      const response = await deleteCity(cityId);
      setData(response?.data);
      addToast(response?.message, "info")
    } catch (err: any) {
      setError(err.message);
      addToast("Somthing went Wrong", "error");
    } finally {
      setLoading(false);
    }
  }, []);

  const delCityState = { loading, error, data };

  return [delCityState, city] as const;
};

export const getDeleteState = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [data, setData] = useState<States[] | []>([]);
  const { addToast } = useToast();

  const state = useCallback(async (stateId: any) => {
    setLoading(true);
    setError(null);
    try {
      const response = await deleteState(stateId);
      setData(response?.data);
      addToast(response?.message, "info")
    } catch (err: any) {
      setError(err.message);
      addToast("Somthing went Wrong", "error");
    } finally {
      setLoading(false);
    }
  }, []);

  const delStateState = { loading, error, data };

  return [delStateState, state] as const;
};


export const getDeleteLanguage = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [data, setData] = useState<LanguageBody[] | []>([]);
  const { addToast } = useToast();

  const lang = useCallback(async (languageId: any) => {
    setLoading(true);
    setError(null);
    try {
      const response = await deleteLanguage(languageId);
      setData(response?.data);
      addToast(response?.message, "info")
    } catch (err: any) {
      setError(err.message);
      addToast("Somthing went Wrong", "error");
    } finally {
      setLoading(false);
    }
  }, []);

  const delLangState = { loading, error, data };

  return [delLangState, lang] as const;
};

export const getUsersList = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [data, setData] = useState<User[] | []>([]);
  const { addToast } = useToast();

  const userList = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await getAllUsers();
      setData(response?.data);
      // addToast(response?.message, "info")
    } catch (err: any) {
      setError(err.message);
      // addToast("Somthing went Wrong", "error");
    } finally {
      setLoading(false);
    }
  }, []);

  const userState = { loading, error, data };

  return [userState, userList] as const;
};


export const getDeleteUser = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [data, setData] = useState<User[] | []>([]);
  const { addToast } = useToast();

  const user = useCallback(async (userId: any) => {
    setLoading(true);
    setError(null);
    try {
      const response = await deleteUser(userId);
      setData(response?.data);
      addToast(response?.message, "info")
    } catch (err: any) {
      setError(err.message);
      addToast("Somthing went Wrong", "error");
    } finally {
      setLoading(false);
    }
  }, []);

  const delUserState = { loading, error, data };

  return [delUserState, user] as const;
};

export const getUpdateLanguage = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [data, setData] = useState<LanguageBody[] | []>([]);
  const { addToast } = useToast();

  const lang = useCallback(async (languageName: any, languagecode: any, languageId: any) => {
    setLoading(true);
    setError(null);
    try {
      const response = await updateLanguage(languageName, languagecode, languageId);
      setData(response?.data);
      addToast(response?.message, "info")
    } catch (err: any) {
      setError(err.message);
      addToast("Somthing went Wrong", "error");
    } finally {
      setLoading(false);
    }
  }, []);

  const updateLangState = { loading, error, data };

  return [updateLangState, lang] as const;
};

export const getAddUser = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [data, setData] = useState<User[] | []>([]);
  const { addToast } = useToast();

  const user = useCallback(async (userName: any, email: any, phoneNumber: any, password: any, roleId: any, languageId: number) => {
    setLoading(true);
    setError(null);
    try {
      const response = await addUser(userName, email, phoneNumber, password, roleId, languageId);
      setData(response?.data);
      addToast(response?.message, "info")
    } catch (err: any) {
      setError(err.message);
      addToast("Somthing went Wrong", "error");
    } finally {
      setLoading(false);
    }
  }, []);

  const addUserState = { loading, error, data };

  return [addUserState, user] as const;
};

export const getUpdateUser = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [data, setData] = useState<User[] | []>([]);
  const { addToast } = useToast();

  const user = useCallback(async (userId: any, userName: any, email: any, phoneNumber: any, roleId: any, isActive: any, languageId: number) => {
    setLoading(true);
    setError(null);
    try {
      const response = await updateUser(userId, userName, email, phoneNumber, roleId, isActive, languageId);
      setData(response?.data);
      addToast(response?.message, "info")
    } catch (err: any) {
      setError(err.message);
      addToast("Somthing went Wrong", "error");
    } finally {
      setLoading(false);
    }
  }, []);

  const updateUserState = { loading, error, data };

  return [updateUserState, user] as const;
};

export const getAllRoles = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [data, setData] = useState<Role[] | []>([]);
  const { addToast } = useToast();

  const roleList = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await getRoles();
      setData(response?.data);
      // addToast(response?.message, "info")
    } catch (err: any) {
      setError(err.message);
      // addToast("Somthing went Wrong", "error");
    } finally {
      setLoading(false);
    }
  }, []);

  const roleState = { loading, error, data };

  return [roleState, roleList] as const;
};