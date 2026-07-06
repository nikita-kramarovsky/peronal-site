import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

import en from './locales/en.json';

const resources = {
  en: {
    translation: en,
  },
};

// The browser language detector touches window/navigator, which don't exist
// during the Node prerender. Only wire it up on the client; the server render
// uses fallbackLng ('en'), matching the language the client detects for now.
const isBrowser = typeof window !== 'undefined';

const instance = i18n.use(initReactI18next);
if (isBrowser) {
  instance.use(LanguageDetector);
}

instance.init({
  resources,
  lng: isBrowser ? undefined : 'en',
  fallbackLng: 'en',
  debug: false,

  interpolation: {
    escapeValue: false,
  },
});

export default i18n;
