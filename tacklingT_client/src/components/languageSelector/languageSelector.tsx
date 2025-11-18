import { useTranslation } from 'react-i18next';

interface Language {
  id?:number;
  lCode: string; 
  lName: string; 
}

interface LanguageSelectorProps {
  languages: Language[]; 
}

export default function LanguageSelector({ languages }: LanguageSelectorProps) {
  const { i18n } = useTranslation();

  const handleLanguageChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const lang = e.target.value;
    i18n.changeLanguage(lang);
    if (typeof window !== 'undefined') {
      localStorage.setItem('language', lang);
    }
  };

  return (
    <div className="flex items-center gap-2">
      <select
        id="language"
        value={i18n.language}
        onChange={handleLanguageChange}
        className="px-3 py-1 text-sm rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white text-gray-800"
      >
        {languages.map((lang) => (
          <option key={lang.lCode} value={lang.lCode}>
            {lang.lName}
          </option>
        ))}
      </select>
    </div>
  );
}
