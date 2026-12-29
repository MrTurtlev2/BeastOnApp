import {Action, combineReducers, configureStore} from '@reduxjs/toolkit';
import {createMigrate, persistReducer, persistStore} from 'redux-persist';
import userReducer from './userSlice';
import trainingPlansReducer from './trainingPlansSlice';
import {TypedUseSelectorHook, useDispatch, useSelector} from 'react-redux';
import {mmkvStorage} from './mmkvStorage';
import Reactotron from './ReactotronConfig';
import outboxSlice from './outboxSlice';
import currentTrainingReducer from './currentTrainingSlice';
import {withExerciseUuids} from '../helpers/exerciseUuid';
import settingsReducer from './settingsSlice';

// v1: sesja treningu ma nowy kształt, więc sesja zapisana przez starszą wersję aplikacji jest odrzucana
// v2: ćwiczenia mają uuid
const migrations = {
    1: (state: any) => ({...state, currentTraining: {session: null}}),
    2: (state: any) => ({
        ...state,
        currentTraining: {session: null},
        trainingPlans: state.trainingPlans && {
            ...state.trainingPlans,
            trainingPlans: withExerciseUuids(state.trainingPlans.trainingPlans ?? []),
        },
    }),
};

const persistConfig = {
    key: 'root',
    version: 2,
    migrate: createMigrate(migrations),
    storage: mmkvStorage,
    whitelist: ['user', 'trainingPlans', 'outbox', 'currentTraining', 'settings'],
};

const combinedReducer = combineReducers({
    user: userReducer,
    trainingPlans: trainingPlansReducer,
    outbox: outboxSlice,
    currentTraining: currentTrainingReducer,
    settings: settingsReducer,
});

const rootReducer = (state, action: Action) => {
    if (action.type === 'RESET') {
        // Ustawienia należą do telefonu, nie do konta, więc zostają po wylogowaniu
        state = {settings: state.settings};
    }
    return combinedReducer(state, action);
};

const persistedReducer = persistReducer(persistConfig, rootReducer);

export const store = configureStore({
    reducer: persistedReducer,
    devTools: false,
    middleware: getDefaultMiddleware =>
        getDefaultMiddleware({
            serializableCheck: false,
        }),
    enhancers: getDefaultEnhancers => {
        const enhancers = getDefaultEnhancers();
        if (__DEV__ && Reactotron.createEnhancer) {
            return enhancers.concat(Reactotron.createEnhancer());
        }
        return enhancers;
    },
});

export const persistor = persistStore(store);

export type RootState = ReturnType<typeof combinedReducer>;

export type AppDispatch = typeof store.dispatch;

export const useAppDispatch = () => useDispatch<AppDispatch>();

export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;

export default store;
