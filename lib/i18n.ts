import * as Localization from 'expo-localization';
import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import en from './locales/en';
import ro from './locales/ro';

const resources = {
    en: { translation: en },
    ro: { translation: ro },
};

const getLanguage = () => {
    const locales = Localization.getLocales();
    return locales[0]?.languageCode || 'en';
};

i18n
    .use(initReactI18next)
    .init({
        resources,
        lng: getLanguage(),
        fallbackLng: 'en',
        interpolation: {
            escapeValue: false,
        },
        compatibilityJSON: 'v3',
    });

export default i18n;
