import {
  Table,
  TableBody,
  TableCell,
  TableHeader,
  TableRow,
} from "../../../components/ui/table";

import { useEffect, useState } from "react";
import { getCityList, getCountryList, getDeleteCity, getDeleteCountry, getDeleteLanguage, getDeleteState, getDeleteUser, getLanguagesList, getStateList, getUsersList } from "../../../services/Services";
import { Edit, Plus, Trash2 } from "lucide-react";
import CountryModal from "./EntityModal";
import { Country } from "../../../model/Country";
import { States } from "../../../model/State";
import { City } from "../../../model/City";
import ConfirmDialog from "../../../components/dialog/ConfirmDialog";
import { getLanguages } from "../../../services/api/Apis";
import { LanguageBody } from "../../../model/LanguageBody";
import { User } from "../../../model/User";
import Badge from '../../../components/ui/badge/Badge'

interface EntityTableProps {
  entityType: any;
}

interface tblData {
  id: any;
  name: any;
}

const EntityTable: React.FC<EntityTableProps> = ({
  entityType
}) => {

  const [countryState, getCountry] = getCountryList();
  const [data, setData] = useState<tblData[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editEntity, setEditEntity] = useState<any>(null);
  const [stateState, getState] = getStateList();
  const [cityState, getCity] = getCityList();
  const [id, setId] = useState();
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [delCountryState, delCountry] = getDeleteCountry();
  const [delCityState, delCity] = getDeleteCity();
  const [delStateState, delState] = getDeleteState();
  const [itemId, setItemId] = useState();
  const [languageState, getLanguage] = getLanguagesList();
  const [langList, setLanList] = useState<LanguageBody[]>([]);
  const [commanEntityList] = useState(['Country', 'State', 'City']);
  const [userState, getUserList] = getUsersList();
  const [usersList, setUserList] = useState<User[]>([]);
  const [selecteLang, setSelectLang] = useState<LanguageBody | any>()
  const [delLangState, delLang] = getDeleteLanguage();
  const [selectUser, setSelectUser] = useState<User | any>();
  const [delUserState, delUser] = getDeleteUser();


  const handleDelete = async () => {
    if (entityType == "Country") {
      await delCountry(itemId);
    } else if (entityType == "State") {
      await delState(itemId);
    } else if (entityType == "City") {
      await delCity(itemId);
    } else if (entityType == "Language") {
      await delLang(selecteLang.id);
    } else if (entityType == "User") {
      await delUser(selectUser.id)
    }
    setIsDialogOpen(false);
    fetchEntities();

  };

  const handleCancel = () => {
    console.log("Canceled");
    setIsDialogOpen(false);
  };


  const handleSave = () => {
    setIsModalOpen(false);
    fetchEntities();
    setEditEntity("");
  };

  const handleSaveCountry = (countryName: string) => {
    console.log("Saved country:", countryName);
    // You can call API or update state here
  };


  const commnEntityHeader = [entityType + " name", "Action"];
  const langHeader = ["Language Name", "Language Code", "Action"];
  const userHeader = ["User Name", "Email", "Phone Number", "Status", "Action"]

  useEffect(() => {
    fetchEntities();
  }, [entityType])

  const fetchEntities = () => {
    if (entityType == "Country") {
      getCountry();
    } else if (entityType == "State") {
      getState();
    } else if (entityType == "City") {
      getCity();
    } else if (entityType == "Language") {
      getLanguage();
    } else if (entityType == "User") {
      getUserList();
    }
  }


  useEffect(() => {
    if (entityType === "Country" && countryState?.data) {
      const mappedData = countryState.data.map((c: Country) => ({
        id: c.countryId,
        name: c.countryName,
      }));
      setData(mappedData);
    }
  }, [entityType, countryState?.data]); // ✅ depend only on data


  useEffect(() => {
    if (entityType === "State" && stateState?.data) {
      const mappedData = stateState.data.map((s: States) => ({
        id: s.stateId,
        name: s.stateName,
      }));
      setData(mappedData);
    }
  }, [entityType, stateState?.data]);



  useEffect(() => {
    if (entityType === "City" && cityState?.data) {
      const mappedData = cityState.data.map((c: City) => ({
        id: c.cityId,
        name: c.cityName,
      }));
      setData(mappedData);
    }
  }, [entityType, cityState?.data]);


  useEffect(() => {
    if (entityType === "Language" && languageState?.data) {
      setLanList(languageState?.data);
    }
  }, [entityType, languageState?.data]);

  useEffect(() => {
    if (entityType === "User" && userState?.data) {
      setUserList(userState?.data);
    }
  }, [entityType, userState?.data]);


  return (

    <div
      className={`rounded-2xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-white/[0.03]`}
    >
      {/* Card Header */}
      <div className="px-6 py-5 flex items-center justify-between">
        <div>
          {/* <h3 className="text-base font-medium text-gray-800 dark:text-white/90">
            {"Manage Country"}
          </h3> */}
          {/* {desc && (
            <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
              {desc}
            </p>
          )} */}
        </div>

        <button
          onClick={() => { setIsModalOpen(true), setEditEntity(""), setSelectLang(""), setSelectUser("") }}
          className="flex items-center gap-2 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors text-sm"
        >
          <Plus size={16} />
          Add
        </button>
      </div>


      {/* Card Body */}
      {/* <div className="p-4 border-t border-gray-100 dark:border-gray-800 sm:p-6">
        <div className="space-y-6">{""}</div>
      </div> */}

      <div className="overflow-hidden rounded-xl border border-gray-200 bg-white dark:border-white/[0.05] dark:bg-white/[0.03]">
        <div className="max-w-full overflow-x-auto">
          <div className="min-w-[1000px]">

            {commanEntityList.includes(entityType) &&
              <Table>
                {/* Table Header */}
                <TableHeader className="border-b border-gray-100 dark:border-white/[0.05]">
                  <TableRow>
                    {commnEntityHeader.map((hName, index) => (
                      <TableCell
                        isHeader
                        key={hName || index}
                        className="px-5 py-3 font-medium text-gray-500 text-start text-theme-xs dark:text-gray-400"
                      >
                        {hName}
                      </TableCell>
                    ))}
                  </TableRow>
                </TableHeader>

                {/* Table Body */}
                <TableBody className="divide-y divide-gray-100 dark:divide-white/[0.05]">
                  {data.map((entityData) => (

                    <TableRow key={entityData.id}>
                      <TableCell className="px-5 py-4 sm:px-6 text-start">
                        <div className="flex items-center gap-3">
                          <div>
                            <span className="block font-medium text-gray-800 text-theme-sm dark:text-white/90">
                              {entityData.name}
                            </span>

                          </div>
                        </div>
                      </TableCell>

                      <TableCell className="px-5 py-4 sm:px-6 text-start">
                        <div className="flex items-end gap-3">
                          {/* Edit Button */}
                          <button
                            onClick={() => {
                              setEditEntity(entityData.name),
                                setId(entityData.id)
                              setIsModalOpen(true)
                            }}
                            className="p-2 rounded-lg bg-blue-100 text-blue-600 hover:bg-blue-200 dark:bg-blue-900/30 dark:text-blue-400"
                          >
                            <Edit size={18} />
                          </button>

                          {/* Delete Button */}
                          <button
                            onClick={() => {
                              setItemId(entityData.id)
                              setIsDialogOpen(true)
                            }}
                            className="p-2 rounded-lg bg-red-100 text-red-600 hover:bg-red-200 dark:bg-red-900/30 dark:text-red-400"
                          >
                            <Trash2 size={18} />
                          </button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            }


            {entityType == "Language" &&

              <Table>
                {/* Table Header */}
                <TableHeader className="border-b border-gray-100 dark:border-white/[0.05]">
                  <TableRow>
                    {langHeader.map((hName, index) => (
                      <TableCell
                        isHeader
                        key={hName || index}
                        className="px-5 py-3 font-medium text-gray-500 text-start text-theme-xs dark:text-gray-400"
                      >
                        {hName}
                      </TableCell>
                    ))}
                  </TableRow>
                </TableHeader>

                {/* Table Body */}
                <TableBody className="divide-y divide-gray-100 dark:divide-white/[0.05]">
                  {langList.map((lang) => (

                    <TableRow key={lang.id}>
                      <TableCell className="px-5 py-4 sm:px-6 text-start">
                        <div className="flex items-center gap-3">
                          <div>
                            <span className="block font-medium text-gray-800 text-theme-sm dark:text-white/90">
                              {lang.lName}
                            </span>

                          </div>
                        </div>
                      </TableCell>

                      <TableCell className="px-5 py-4 sm:px-6 text-start">
                        <div className="flex items-center gap-3">
                          <div>
                            <span className="block font-medium text-gray-800 text-theme-sm dark:text-white/90">
                              {lang.lCode}
                            </span>

                          </div>
                        </div>
                      </TableCell>

                      <TableCell className="px-5 py-4 sm:px-6 text-start">
                        <div className="flex items-end gap-3">
                          {/* Edit Button */}
                          <button
                            onClick={() => {
                              setSelectLang(lang),
                                setIsModalOpen(true)
                            }}
                            className="p-2 rounded-lg bg-blue-100 text-blue-600 hover:bg-blue-200 dark:bg-blue-900/30 dark:text-blue-400"
                          >
                            <Edit size={18} />
                          </button>

                          {/* Delete Button */}
                          <button
                            onClick={() => {
                              setSelectLang(lang)
                              setIsDialogOpen(true)
                            }}
                            className="p-2 rounded-lg bg-red-100 text-red-600 hover:bg-red-200 dark:bg-red-900/30 dark:text-red-400"
                          >
                            <Trash2 size={18} />
                          </button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            }


            {entityType === "User" &&

              <Table>
                {/* Table Header */}
                <TableHeader className="border-b border-gray-100 dark:border-white/[0.05]">
                  <TableRow>
                    {userHeader.map((hName, index) => (
                      <TableCell
                        isHeader
                        key={hName || index}
                        className="px-5 py-3 font-medium text-gray-500 text-start text-theme-xs dark:text-gray-400"
                      >
                        {hName}
                      </TableCell>
                    ))}
                  </TableRow>
                </TableHeader>

                {/* Table Body */}
                <TableBody className="divide-y divide-gray-100 dark:divide-white/[0.05]">
                  {usersList.map((user) => (

                    <TableRow key={user.id}>
                      <TableCell className="px-5 py-4 sm:px-6 text-start">
                        <div className="flex items-center gap-3">
                          <div>
                            <span className="block font-medium text-gray-800 text-theme-sm dark:text-white/90">
                              {user.name}
                            </span>

                          </div>
                        </div>
                      </TableCell>

                      <TableCell className="px-5 py-4 sm:px-6 text-start">
                        <div className="flex items-center gap-3">
                          <div>
                            <span className="block font-medium text-gray-800 text-theme-sm dark:text-white/90">
                              {user.email}
                            </span>

                          </div>
                        </div>
                      </TableCell>

                      <TableCell className="px-5 py-4 sm:px-6 text-start">
                        <div className="flex items-center gap-3">
                          <div>
                            <span className="block font-medium text-gray-800 text-theme-sm dark:text-white/90">
                              {user.phoneNumber}
                            </span>

                          </div>
                        </div>
                      </TableCell>

                      <TableCell className="px-4 py-3 text-gray-500 text-start text-theme-sm dark:text-gray-400">
                        <Badge color={user.isActive ? "success" : "warning"}>
                          {user.isActive ? "active" : "pending"}
                        </Badge>
                      </TableCell>

                      <TableCell className="px-5 py-4 sm:px-6 text-start">
                        <div className="flex items-end gap-3">
                          {/* Edit Button */}
                          <button
                            onClick={() => {
                              setSelectUser(user)
                              setIsModalOpen(true)
                            }}
                            className="p-2 rounded-lg bg-blue-100 text-blue-600 hover:bg-blue-200 dark:bg-blue-900/30 dark:text-blue-400"
                          >
                            <Edit size={18} />
                          </button>

                          {/* Delete Button */}
                          <button
                            onClick={() => {
                              setSelectUser(user)
                              setIsDialogOpen(true)
                            }}
                            className="p-2 rounded-lg bg-red-100 text-red-600 hover:bg-red-200 dark:bg-red-900/30 dark:text-red-400"
                          >
                            <Trash2 size={18} />
                          </button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            }

          </div>
        </div>
      </div>

      <CountryModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handleSave}
        mode={
          commanEntityList.includes(entityType) ? editEntity ? "edit" : "add" :
            entityType == "Language" ? (selecteLang ? "edit" : "add") : selectUser ? "edit" : "add"
        }
        intialEditEntity={editEntity || ""}
        entityType={entityType}
        id={id}
        commanEntityList={commanEntityList}
        languageModal={selecteLang}
        userModal={selectUser}
      />

      <ConfirmDialog
        isOpen={isDialogOpen}
        title="Delete Confirmation"
        message="Are you sure you want to delete this item?"
        onConfirm={handleDelete}
        onCancel={handleCancel}
      />

    </div>

  );
}

export default EntityTable;