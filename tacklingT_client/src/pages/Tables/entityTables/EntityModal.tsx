import React, { useEffect, useState } from "react";
import { useToast } from '../../../context/ToastContext'
import { getAddCity, getAddCountry, getAddLanguage, getAddState, getAddUser, getAllRoles, getLanguagesList, getUpdateCity, getUpdateCountry, getUpdateLanguage, getUpdateState, getUpdateUser } from "../../../services/Services";
import { LanguageBody } from "../../../model/LanguageBody";
import { User } from "../../../model/User";
import Switch from "../../../components/form/switch/Switch";
import { emailValidator, passwordValidator } from "../../../utils/validator";
import Input from "../../../components/form/input/InputField";
import Label from "../../../components/form/Label";
import Select from "../../../components/form/Select";

interface EntityModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: () => void;
  intialEditEntity?: string;
  mode?: "add" | "edit";
  entityType: "Country" | "State" | "City" | "Language" | "User";
  id: any;
  languageModal?: LanguageBody
  commanEntityList?: any[]
  userModal?: User
}

const EntityModal: React.FC<EntityModalProps> = ({
  isOpen,
  onClose,
  onSave,
  intialEditEntity = "",
  mode = "add",
  entityType,
  id,
  languageModal,
  commanEntityList,
  userModal
}) => {
  const [name, setName] = useState(intialEditEntity);
  const { addToast } = useToast();
  const [countryState, updateCountry] = getUpdateCountry();
  const [stateState, updateState] = getUpdateState();
  const [cityState, updateCity] = getUpdateCity();
  const [countryAddState, addCountry] = getAddCountry();
  const [stateAddState, addState] = getAddState();
  const [cityAddState, addCity] = getAddCity();
  const [langName, setLangName] = useState(languageModal?.lName);
  const [langCode, setLangCode] = useState(languageModal?.lCode);
  const [updateLangState, updateLang] = getUpdateLanguage()
  const [addLangState, addLang] = getAddLanguage();
  const [userName, setUserName] = useState(userModal?.name);
  const [email, setEmail] = useState<any>(userModal?.email);
  const [phoneNo, setPhoneNo] = useState(userModal?.phoneNumber);
  const [roleId, setRoleId] = useState<any>();
  const [isActive, setIsActive] = useState<boolean>(userModal?.isActive)
  const [addUserState, addUser] = getAddUser();
  const [updateUserState, updateUser] = getUpdateUser()
  const [userRoleList, setUserRoleList] = useState<{ id: any, value: string }[]>([])
  const [password, setPassword] = useState<any>();
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({});
  const [roleState, getRoleList] = getAllRoles()
  const [roleValue, setRoleValue] = useState<string>();
  const [languageState, getLanguage] = getLanguagesList();
  const [languageList, setLanguageList] = useState<{ id: any, value: string }[]>([]);
  const [langValue, setLangValue] = useState<string>();
  const [languageId, setLanguageId] = useState<any>();

  useEffect(() => {
    setName(intialEditEntity); // update field when opening edit
  }, [intialEditEntity]);

  useEffect(() => {
    setLangName(languageModal?.lName);
    setLangCode(languageModal?.lCode);
  }, [languageModal]);

  useEffect(() => {
    setUserName(userModal?.name);
    setEmail(userModal?.email);
    setPhoneNo(userModal?.phoneNumber);
    setIsActive(userModal?.isActive);
    setRoleId(userModal?.roleId);
    getLanguage()
  }, [userModal]);

  useEffect(() => {
    getRoleList()
  }, [userModal, mode == "add"]);

  useEffect(() => {
    if (roleState?.data) {
      const roleList = roleState.data.map((role) => ({
        id: role.id,
        value: role?.roleName
      }))
      setUserRoleList(roleList)
      const data = roleState?.data.find(role => role.id == userModal?.roleId);
      setRoleValue(data?.roleName)
    }
  }, [roleState?.data]);

  useEffect(() => {
    if (languageState?.data) {
      const langList = languageState?.data.map((l) => ({
        id: l.id,
        value: l.lName
      }))
      setLanguageList(langList)
      const data = languageState?.data.find(lang => lang.id == userModal?.languageId);
      setLangValue(data?.lName);
    }
  }, [languageState?.data])

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (commanEntityList?.includes(entityType)) {
      if (!name.trim()) return addToast("Please enter a" + `${entityType}` + "name error");
    } else if (entityType == "Language") {
      if (!langCode && !langName) return addToast("Please enter all required fields");
    }
    // onSave(name);
    if (entityType === "Country") {
      if (mode == "add") {
        await addCountry(name);
      } else if (mode == "edit") {
        await updateCountry(name, id);
      }
    } else if (entityType === "State") {
      if (mode == "add") {
        await addState(name);
      } else if (mode == "edit") {
        await updateState(name, id);
      }
    } else if (entityType === "City") {
      if (mode == "add") {
        await addCity(name);
      } else if (mode == "edit") {
        await updateCity(name, id);
      }
    } else if (entityType === "Language") {
      if (mode == "add") {
        await addLang(langName, langCode);
      } else if (mode == "edit") {
        await updateLang(langName, langCode, languageModal?.id)
      }
    } else if (entityType == "User") {
      if (mode == "add") {
        await addUser(userName, email, phoneNo, password, roleId, languageId)
      } else if (mode == "edit") {
        await updateUser(userModal?.id, userName, email, phoneNo, roleId, isActive, languageId)
      }
    }
    setName("");
    setLangName("");
    setLangCode("");
    setUserName("");
    setEmail("");
    setPassword("");
    setPhoneNo("")
    setRoleId("")
    setIsActive(false);
    onClose();
    onSave();
  };

  const handleSwitchChange = (checked: boolean) => {
    setIsActive(checked ? true : false);
  }

  const validate = (): boolean => {
    const newErrors: { email?: string; password?: string } = {};
    newErrors.email = emailValidator(email);
    newErrors.password = passwordValidator(password);
    setErrors(newErrors);

    return (errors.email && errors.password) ? false : true
  };

  const handleSelectChange = (value: string) => {
    const selected = userRoleList.find(opt => opt.value === value);
    if (selected) {
      setRoleId(selected.id);
    }
  };

  const handleLanguageChange = (value: string) => {
    const selected = languageList.find(opt => opt.value === value);
    if (selected) {
      setLanguageId(selected.id);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
      <div className="bg-white rounded-2xl shadow-lg w-full max-w-md p-6">
        {/* Header */}
        <div className="flex justify-between items-center border-b pb-3">
          <h2 className="text-lg font-semibold text-gray-800">
            {mode === "add" ? `Add ${entityType}` : `Edit ${entityType}`}
          </h2>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700 transition"
          >
            ✕
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="mt-4">

          {commanEntityList?.includes(entityType) &&
            <div className="mb-4">
              <label
                htmlFor="countryName"
                className="block text-sm font-medium text-gray-700 mb-1"
              >
                {entityType} Name
              </label>
              <input
                id={`${entityType}name`}
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={`Enter ${entityType} name`}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
              />
            </div>
          }

          {entityType === "Language" &&
            <div>
              <div className="mb-4">
                <label
                  htmlFor="languageName"
                  className="block text-sm font-medium text-gray-700 mb-1"
                >
                  {entityType} Name
                </label>
                <input
                  id={`${entityType}name`}
                  type="text"
                  value={languageModal?.lName}
                  onChange={(e) => setLangName(e.target.value)}
                  placeholder={`Enter ${entityType} name`}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
                />
              </div>

              <div className="mb-4">
                <label
                  htmlFor="languagecode"
                  className="block text-sm font-medium text-gray-700 mb-1"
                >
                  {entityType} Code
                </label>
                <input
                  id={`${entityType} code`}
                  type="text"
                  value={languageModal?.lCode}
                  onChange={(e) => setLangCode(e.target.value)}
                  placeholder={`Enter ${entityType} name`}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
                />
              </div>
            </div>
          }

          {entityType == "User" &&
            <div>
              <div className="mb-4">
                <label
                  htmlFor="UserName"
                  className="block text-sm font-medium text-gray-700 mb-1"
                >
                  {entityType} Name
                </label>
                <input
                  id={`${entityType}name`}
                  type="text"
                  value={userModal?.name}
                  onChange={(e) => setUserName(e.target.value)}
                  placeholder={`Enter ${entityType} name`}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
                />
              </div>

              <div className="mb-4">
                <label
                  htmlFor="email"
                  className="block text-sm font-medium text-gray-700 mb-1"
                >
                  Email
                </label>
                <Input
                  id="email"
                  type="text"
                  value={userModal?.email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={`Enter ${entityType} name`}
                  error={errors.email}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
                />
              </div>

              <div className="mb-4">
                <label
                  htmlFor="phoneNumber"
                  className="block text-sm font-medium text-gray-700 mb-1"
                >
                  Phone Number
                </label>
                <input
                  id="phone"
                  type="tel"
                  value={userModal?.phoneNumber}
                  onChange={(e) => setPhoneNo(e.target.value)}
                  placeholder={`Enter ${entityType} name`}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
                />
              </div>

              {mode == "add" &&
                <div>
                  <div className="mb-4">
                    <label
                      htmlFor="password"
                      className="block text-sm font-medium text-gray-700 mb-1"
                    >
                      Password
                    </label>
                    <Input
                      id="password"
                      type="tel"
                      value={userModal?.phoneNumber}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder={`Enter ${entityType} name`}
                      error={errors.password}
                      className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
                    />
                  </div>
                </div>

              }
              <div>
                <Label>Select Role</Label>
                <Select
                  options={userRoleList}
                  placeholder="Select Option"
                  onChange={handleSelectChange}
                  defaultValue={roleValue}
                  className="dark:bg-dark-900"
                />
              </div>

              <div className="mt-4">
                <Label>Select Language</Label>
                <Select
                  options={languageList}
                  placeholder="Select Option"
                  onChange={handleLanguageChange}
                  defaultValue={langValue}
                  className="dark:bg-dark-900"
                />
              </div>

              {mode === "edit" &&
                <div className="flex items-center gap-2 mt-4">
                  <label
                    htmlFor="isActive"
                    className="text-sm font-medium text-gray-700"
                  >
                    Status
                  </label>
                  <Switch
                    label=""
                    defaultChecked={userModal?.isActive}
                    onChange={handleSwitchChange}
                  />
                </div>

              }

            </div>

          }

          {/* Buttons */}
          <div className="flex justify-end gap-3 mt-6">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-lg border border-gray-300 text-gray-600 hover:bg-gray-100"
            >
              Cancel
            </button>
            <button
              type="submit"
              className={`px-4 py-2 rounded-lg text-white transition ${mode === "add"
                ? "bg-green-600 hover:bg-green-700"
                : "bg-blue-600 hover:bg-blue-700"
                }`}
            >
              {mode === "add" ? "Save" : "Update"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EntityModal;
