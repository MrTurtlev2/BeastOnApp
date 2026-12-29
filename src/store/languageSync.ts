import i18n, {getSystemLanguage} from '../language/i18n';
import store from './index';

// Redux jest źródłem prawdy: po wczytaniu z persista i po każdej zmianie ustawień przełącza język w i18n
const syncLanguage = () => {
    const language = store.getState().settings.language ?? getSystemLanguage();
    if (i18n.language !== language) i18n.changeLanguage(language);
};

syncLanguage();
store.subscribe(syncLanguage);
