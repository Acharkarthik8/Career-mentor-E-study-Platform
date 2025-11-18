import { Upload } from 'lucide-react';
import { Course } from '../../model/course';
import { LanguageBody } from '../../model/LanguageBody';
import Radio from '../../components/form/input/Radio';
import { useEffect, useState } from 'react';
import Input from '../../components/form/input/InputField';
import Select from '../../components/form/Select';
import TextArea from '../../components/form/input/TextArea';
import { getUploadFile } from '../../services/FileUpload';
import Label from '../../components/form/Label';
import { checkAndGenerateFullUrl } from '../../utils/fileUtils'
import { getPCourseByLang } from '../../services/CourseService';
import Checkbox from '../../components/form/input/Checkbox';

interface CourseFormProps {
  course: Course;
  language: LanguageBody[];
  baseCourse: Course[];
  onChange: (course: Course) => void;
}

const CourseForm: React.FC<CourseFormProps> = ({ course, onChange, language, baseCourse }) => {
  const [selectLangValue, setSelectLangValue] = useState<string>();
  const [seletedLang, setSelectedLang] = useState<any>();
  const [parentCourseId, setParentCourseId] = useState<any>(0);
  const [listPLangState, getPCourseLangList] = getPCourseByLang();
  const [languageIdList, setLanguageIdList] = useState<number[]>([]);

  const handleThumbnailUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Create a preview URL for displaying locally
    const previewUrl = URL.createObjectURL(file);

    onChange({
      ...course,
      thumbnailFile: file,
      thumbnailUrl: previewUrl,
    });
  };

  const handleRadioChange = (value: string) => {
    setSelectLangValue(value);
    const selected = language.find(l => l.lName === value);
    if (selected) {
      setSelectedLang(selected.id);
      onChange({ ...course, languageId: selected.id! });
  }
  };

  const handleParentSelection = (value: string) => {
    const selected = baseCourse.find((c) => c.title === value);
    setParentCourseId(selected?.id ?? 0);
    onChange({ ...course, parentCourseId: selected?.id ?? 0 });
  };

  useEffect(() => {
    if (course?.languageId && language.length > 0) {
      const langObj = language.find(l => l.id === course.languageId);
      if (langObj) {
        setSelectLangValue(langObj.lName);
        setSelectedLang(langObj.id);
      }
    }
  }, [course, language]);

  const fetchPCourseLangList = async () => {
    await getPCourseLangList(parentCourseId)
  }

  useEffect(() => {
    if (parentCourseId > 0) {
      fetchPCourseLangList();
      setSelectLangValue('');
    }
  }, [parentCourseId])

  useEffect(() => {
    if (listPLangState?.data) {
      setLanguageIdList(listPLangState?.data);
    }
  }, [listPLangState?.data])

  const handleDisableLangRadio = (id: number): boolean => {
    return parentCourseId == 0 ? false : languageIdList.includes(id) ? true : false;
  }


  return (
    <div className="space-y-4">
      <div>
        <Label className="block text-sm font-medium text-gray-700 mb-2">
          Select Existing Course (Optional)
        </Label>

        <Select
          options={[
            { id: 0, value: "Create new base course" },
            ...baseCourse.map((c) => ({ id: c.id, value: c.title })),
          ]}
          placeholder="Select a base course"
          defaultValue={
            baseCourse.find((c) => c.id === parentCourseId)?.title ||
            "Create new base course"
          }
          onChange={(value) => handleParentSelection(value)}
          className="w-full border rounded-md p-2"
        />


        <p className="text-xs text-gray-500 mt-1">
          Choose an existing course to create its version in another language,
          or select “Create new base course” to start from scratch.
        </p>
      </div>

      <div>
        <Label className="block text-sm font-medium text-gray-700 mb-2">
          Select Languages *
        </Label>
        <div className="flex flex-wrap items-center gap-8 pt-3 ">
          {language.map((lang, index) => (
            <Radio
              key={lang.lName}
              id={`language-${lang.lName}`}
              name="languages"
              value={lang.lName}
              checked={selectLangValue === lang.lName}
              onChange={() => handleRadioChange(lang.lName)}
              label={lang.lName}
              disabled={handleDisableLangRadio(lang.id!)}
            />
          ))}
        </div>
      </div>

      <div>
        <Label className="block text-sm font-medium text-gray-700 mb-2">
          Course Name *
        </Label>
        <Input
          type="text"
          value={course.title}
          onChange={(e) => onChange({ ...course, title: e.target.value })}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          placeholder="Enter course name"
        />
      </div>

      <div>
        <Label className="block text-sm font-medium text-gray-700 mb-2">
          Description
        </Label>
        <TextArea
          value={course.description}
          onChange={(value) => onChange({ ...course, description: value })}
          rows={3}
          placeholder="Enter course description"
          // hint="Provide a short and clear description for your course."
        />
      </div>

      <div>
        <Label className="block text-sm font-medium text-gray-700 mb-2">
          Thumbnail Image
        </Label>
        <div className="flex items-center gap-4">
          {course.thumbnailUrl && (
            <img
              src={checkAndGenerateFullUrl(course.thumbnailUrl)}
              alt="Thumbnail"
              className="w-32 h-32 object-cover rounded-lg"
            />
          )}
          <Label className="flex items-center gap-2 bg-gray-100 text-gray-700 px-4 py-2 rounded-lg cursor-pointer hover:bg-gray-200 transition-colors">
            <Upload size={20} />
            Upload Image
            <input
              type="file"
              accept="image/*"
              onChange={handleThumbnailUpload}
              className="hidden"
            />
          </Label>
        </div>
      </div>

      <div className='mt-4'>
        <Label className="block text-sm font-medium text-gray-700 mb-2">
          Course is optional
        </Label>
        <Checkbox
          label='Optional'
          checked={course.isOptional}
          onChange={(value) => onChange({ ...course, isOptional: value })}
        >
        </Checkbox>
      </div>
    </div>
  );
};

export default CourseForm;