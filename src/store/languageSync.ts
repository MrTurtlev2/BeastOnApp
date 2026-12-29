import i18n, {getSystemLanguage} from '../language/i18n';
import store from './index';

const syncLanguage = () => {
    const language = store.getState().settings.language ?? getSystemLanguage();
    if (i18n.language !== language) i18n.changeLanguage(language);
};

syncLanguage();
store.subscribe(syncLanguage);
