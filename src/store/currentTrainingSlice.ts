import {createSlice, PayloadAction} from '@reduxjs/toolkit';
import {IExercise, IExerciseSet} from '../constants/interfaces';

export type CurrentBreak = {
    endsAt: number;
    duration: number;
    pausedMsLeft: number | null;
};

export type CurrentTrainingSession = {
    planUuid: string | null;
    planName: string;
    exercises: IExercise[];
    currentExerciseIndex: number;
    completedSets: number[]; // liczba zaliczonych serii dla każdego ćwiczenia
    startedAt: number;
    currentBreak: CurrentBreak | null;
};

type StartTrainingPayload = {
    planUuid?: string | null;
    planName?: string;
    exercises: IExercise[];
    currentExerciseIndex: number;
    completedSets?: number[];
    startedAt: number;
};

type CurrentTrainingState = {
    session: CurrentTrainingSession | null;
};

const initialState: CurrentTrainingState = {session: null};

export const getBreakMsLeft = (currentBreak: CurrentBreak | null) => {
    if (!currentBreak) return 0;
    return Math.max(0, currentBreak.pausedMsLeft ?? currentBreak.endsAt - Date.now());
};

export const isExerciseDone = (session: CurrentTrainingSession, index: number) =>
    session.completedSets[index] >= session.exercises[index].sets.length;

export const getDoneExercisesCount = (session: CurrentTrainingSession) =>
    session.exercises.filter((_, index) => isExerciseDone(session, index)).length;

export const isTrainingDone = (session: CurrentTrainingSession) => getDoneExercisesCount(session) === session.exercises.length;

export const getNextExerciseIndex = (session: CurrentTrainingSession) => {
    const {exercises, currentExerciseIndex} = session;
    const indexesInOrder = exercises.map((_, offset) => (currentExerciseIndex + 1 + offset) % exercises.length);
    return indexesInOrder.find(index => !isExerciseDone(session, index)) ?? currentExerciseIndex;
};

export const getNextSet = (session: CurrentTrainingSession) => {
    const {currentExerciseIndex, exercises, completedSets} = session;
    const exerciseIndex = isExerciseDone(session, currentExerciseIndex) ? getNextExerciseIndex(session) : currentExerciseIndex;
    const {name, sets} = exercises[exerciseIndex];
    const setIndex = Math.min(completedSets[exerciseIndex], sets.length - 1);
    return {exerciseName: name, set: sets[setIndex], setNumber: setIndex + 1, setsCount: sets.length};
};

const currentTrainingSlice = createSlice({
    name: 'currentTraining',
    initialState,
    reducers: {
        startTraining(state, action: PayloadAction<StartTrainingPayload>) {
            const {planUuid, planName, exercises, currentExerciseIndex, completedSets, startedAt} = action.payload;
            state.session = {
                planUuid: planUuid ?? null,
                planName: planName ?? '',
                exercises,
                currentExerciseIndex,
                completedSets: exercises.map((exercise, index) => Math.min(completedSets?.[index] ?? 0, exercise.sets.length)),
                startedAt,
                currentBreak: null,
            };
        },
        setCurrentExerciseIndex(state, action: PayloadAction<number>) {
            if (!state.session) return;
            state.session.currentExerciseIndex = action.payload;
            state.session.currentBreak = null;
        },
        completeSet(state, action: PayloadAction<IExerciseSet>) {
            if (!state.session) return;
            const {exercises, completedSets, currentExerciseIndex} = state.session;
            const setIndex = completedSets[currentExerciseIndex];
            if (setIndex >= exercises[currentExerciseIndex].sets.length) return;
            exercises[currentExerciseIndex].sets[setIndex] = action.payload;
            completedSets[currentExerciseIndex] = setIndex + 1;
        },
        startBreak(state, action: PayloadAction<number>) {
            if (!state.session) return;
            state.session.currentBreak = {
                endsAt: Date.now() + action.payload * 1000,
                duration: action.payload,
                pausedMsLeft: null,
            };
        },
        addBreakTime(state, action: PayloadAction<number>) {
            const currentBreak = state.session?.currentBreak;
            if (!currentBreak) return;
            const msLeft = getBreakMsLeft(currentBreak);
            const newMsLeft = msLeft + action.payload * 1000;
            currentBreak.duration = msLeft === 0 ? action.payload : currentBreak.duration + action.payload;
            if (currentBreak.pausedMsLeft === null) {
                currentBreak.endsAt = Date.now() + newMsLeft;
            } else {
                currentBreak.pausedMsLeft = newMsLeft;
            }
        },
        pauseBreak(state) {
            const currentBreak = state.session?.currentBreak;
            if (!currentBreak || currentBreak.pausedMsLeft !== null) return;
            currentBreak.pausedMsLeft = getBreakMsLeft(currentBreak);
        },
        resumeBreak(state) {
            const currentBreak = state.session?.currentBreak;
            if (!currentBreak || currentBreak.pausedMsLeft === null) return;
            currentBreak.endsAt = Date.now() + currentBreak.pausedMsLeft;
            currentBreak.pausedMsLeft = null;
        },
        clearBreak(state) {
            if (!state.session) return;
            state.session.currentBreak = null;
        },
        clearCurrentTraining(state) {
            state.session = null;
        },
    },
});

export const {
    startTraining,
    setCurrentExerciseIndex,
    completeSet,
    startBreak,
    addBreakTime,
    pauseBreak,
    resumeBreak,
    clearBreak,
    clearCurrentTraining,
} = currentTrainingSlice.actions;

export default currentTrainingSlice.reducer;
