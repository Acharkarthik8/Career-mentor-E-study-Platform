// src/i18n.tsx (or src/i18n.ts)
import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import en from './locales/en.json';
import kn from './locales/kn.json';
import ta from './locales/ta.json';
import hi from './locales/hi.json';

// Type for your translation resources
const resources = {
  en: { translation: en },
  kn: { translation: kn },
  ta: { translation: ta },
  hi: { translation: hi },
} as const;

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: (typeof window !== 'undefined' && localStorage.getItem('language')) || 'en',
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false, // React already escapes by default
    },
  });

export default i18n;
