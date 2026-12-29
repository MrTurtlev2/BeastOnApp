import {createSlice, PayloadAction} from '@reduxjs/toolkit';
import type {AppLanguage} from '../language/i18n';

interface ISettingsState {
    language: AppLanguage | null; // null = język systemu
}

const initialState: ISettingsState = {
    language: null,
};

const settingsSlice = createSlice({
    name: 'settings',
    initialState,
    reducers: {
        setLanguage(state, action: PayloadAction<AppLanguage>) {
            state.language = action.payload;
        },
    },
});

export const {setLanguage} = settingsSlice.actions;
export default settingsSlice.reducer;
