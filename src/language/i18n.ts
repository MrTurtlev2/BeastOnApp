import {initReactI18next} from 'react-i18next';
import en from './en.json';
import pl from './pl.json';
import i18n from 'i18next';
import {I18nManager} from 'react-native';

const resources = {
    en: {translation: en},
    pl: {translation: pl},
};

export type AppLanguage = keyof typeof resources;

const FALLBACK_LANGUAGE: AppLanguage = 'en';

export const getSystemLanguage = (): AppLanguage => {
    const language = I18nManager.getConstants().localeIdentifier?.split(/[-_]/)[0].toLowerCase();
    return language in resources ? (language as AppLanguage) : FALLBACK_LANGUAGE;
};

i18n.use(initReactI18next).init({
    resources,
    lng: getSystemLanguage(),
    fallbackLng: FALLBACK_LANGUAGE,
});

export default i18n;
