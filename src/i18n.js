import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

import translationEN from './locales/en/translation.json';

i18n
  .use(initReactI18next)
  .init({
    resources: {
      en: {
        translation: translationEN,
      },
    },
    lng: 'en',             // default language
    fallbackLng: 'en',     // fallback if key not found

    interpolation: {
      escapeValue: false,  // not needed for React
    },
  });

export default i18n;
