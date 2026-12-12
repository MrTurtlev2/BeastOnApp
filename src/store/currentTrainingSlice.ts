import {createSlice, PayloadAction} from '@reduxjs/toolkit';
import {IExercise} from '../constants/interfaces';

export type CurrentTrainingSession = {
    planUuid: string | null;
    exercises: IExercise[];
    currentExerciseIndex: number;
    completedSets: number;
    startedAt: number;
    breakEndsAt: number | null;
};

type StartTrainingPayload = {
    planUuid?: string | null;
    exercises: IExercise[];
    currentExerciseIndex?: number;
    completedSets?: number;
    startedAt?: number;
    breakEndsAt?: number | null;
};

type CurrentTrainingState = {
    session: CurrentTrainingSession | null;
};

const initialState: CurrentTrainingState = {session: null};

const currentTrainingSlice = createSlice({
    name: 'currentTraining',
    initialState,
    reducers: {
        startTraining(state, action: PayloadAction<StartTrainingPayload>) {
            const payload = action.payload;
            state.session = {
                planUuid: payload.planUuid ?? null,
                exercises: payload.exercises,
                currentExerciseIndex: payload.currentExerciseIndex ?? 0,
                completedSets: payload.completedSets ?? 0,
                startedAt: payload.startedAt ?? 0,
                breakEndsAt: payload.breakEndsAt ?? null,
            };
        },
        setCurrentExerciseIndex(state, action: PayloadAction<number>) {
            if (!state.session) return;
            state.session.currentExerciseIndex = action.payload;
            state.session.completedSets = 0;
            state.session.breakEndsAt = null;
        },
        setCompletedSets(state, action: PayloadAction<number>) {
            if (!state.session) return;
            state.session.completedSets = Math.max(0, action.payload);
            state.session.breakEndsAt = null;
        },
        setBreakEndsAt(state, action: PayloadAction<number | null>) {
            if (!state.session) return;
            state.session.breakEndsAt = action.payload;
        },
        clearCurrentTraining(state) {
            state.session = null;
        },
    },
});

export const {startTraining, setCurrentExerciseIndex, setCompletedSets, setBreakEndsAt, clearCurrentTraining} =
    currentTrainingSlice.actions;

export default currentTrainingSlice.reducer;
