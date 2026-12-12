import {createNavigationContainerRef} from '@react-navigation/native';
import store from '../../store';
import {IExercise} from '../../constants/interfaces';
import {startTraining} from '../../store/currentTrainingSlice';

export const navigationRef = createNavigationContainerRef();

type NotificationNavigationData = {[key: string]: string | undefined};

const parseExerciseList = (rawExercises: string | undefined, exercise: IExercise): IExercise[] => {
    if (!rawExercises) return [exercise];
    try {
        const parsed = JSON.parse(rawExercises);
        return Array.isArray(parsed) && parsed.length > 0 ? parsed : [exercise];
    } catch {
        return [exercise];
    }
};

const getNotificationExerciseList = (data: NotificationNavigationData, exercise: IExercise): IExercise[] => {
    const planUuid = data.planUuid || null;
    const session = store.getState().currentTraining.session;
    if (session?.planUuid === planUuid && session.exercises.length > 0) {
        return session.exercises;
    }
    return parseExerciseList(data.exercises, exercise);
};

const getNotificationSessionStartedAt = (planUuid: string | null) => {
    const session = store.getState().currentTraining.session;
    return session?.planUuid === planUuid ? session.startedAt : Date.now();
};

let pendingExerciseNotification: NotificationNavigationData | null = null;
let lastHandledNotificationId: string | undefined;
let pendingBreakNotification: NotificationNavigationData | null = null;

export function navigate(name: string, params?: any) {
    if (navigationRef.isReady()) {
        navigationRef.navigate(name as never, params as never);
    } else {
        console.warn('Navigation not ready yet');
    }
}

export function navigateToExerciseFromNotification(data?: {[key: string]: string | undefined}) {
    if (!data?.exercise) return;

    if (data.navigationRequestId && data.navigationRequestId === lastHandledNotificationId) return;

    pendingExerciseNotification = data;
    processPendingNotificationNavigation();
}

export function navigateToBreakFromNotification(data?: NotificationNavigationData) {
    if (!data?.exercise) return;
    pendingBreakNotification = data;
    processPendingNotificationNavigation();
}

export function processPendingNotificationNavigation() {
    const breakData = pendingBreakNotification;
    if (breakData?.exercise && navigationRef.isReady()) {
        try {
            const exercise = JSON.parse(breakData.exercise);
            const exercises = getNotificationExerciseList(breakData, exercise);
            const currentExerciseIndex = Number(breakData.currentExerciseIndex ?? 0);
            const endsAt = Number(breakData.endsAt);
            const duration = Math.max(0, Math.ceil((endsAt - Date.now()) / 1000));
            const planUuid = breakData.planUuid || null;
            store.dispatch(
                startTraining({
                    planUuid,
                    exercises,
                    currentExerciseIndex,
                    completedSets: Number(breakData.setIndex ?? 0),
                    breakEndsAt: endsAt,
                    startedAt: getNotificationSessionStartedAt(planUuid),
                }),
            );
            navigationRef.resetRoot({
                index: 0,
                routes: [
                    {
                        name: 'AppRoot',
                        state: {
                            index: 0,
                            routes: [
                                {
                                    name: 'Home',
                                    state: {
                                        index: 2,
                                        routes: [
                                            {name: 'HomeMain'},
                                            {
                                                name: 'ExerciseScreen',
                                                params: {
                                                    exercise,
                                                    exercises,
                                                    currentExerciseIndex,
                                                    completedSets: Number(breakData.setIndex ?? 0),
                                                    planUuid,
                                                },
                                            },
                                            {
                                                name: 'BreakScreen',
                                                params: {
                                                    exercise,
                                                    duration,
                                                    endsAt,
                                                    setIndex: Number(breakData.setIndex ?? 0),
                                                    totalSets: Number(breakData.totalSets ?? exercise.sets?.length ?? 1),
                                                    isLastSet: breakData.isLastSet === 'true',
                                                    exercises,
                                                    currentExerciseIndex,
                                                    planUuid,
                                                },
                                            },
                                        ],
                                    },
                                },
                            ],
                        },
                    },
                ],
            } as never);
            pendingBreakNotification = null;
            return;
        } catch (error) {
            console.warn('Could not open break from notification:', error);
            pendingBreakNotification = null;
        }
    }

    const data = pendingExerciseNotification;
    if (!data?.exercise || !navigationRef.isReady()) return;

    try {
        const exercise = JSON.parse(data.exercise);
        const exercises = getNotificationExerciseList(data, exercise);
        const currentExerciseIndex = Number(data.currentExerciseIndex ?? 0);
        const completedSets = Number(data.completedSets ?? 0);
        const planUuid = data.planUuid || null;
        store.dispatch(
            startTraining({
                planUuid,
                exercises,
                currentExerciseIndex,
                completedSets,
                startedAt: getNotificationSessionStartedAt(planUuid),
            }),
        );

        navigationRef.resetRoot({
            index: 0,
            routes: [
                {
                    name: 'AppRoot',
                    state: {
                        index: 0,
                        routes: [
                            {
                                name: 'Home',
                                state: {
                                    index: 1,
                                    routes: [
                                        {name: 'HomeMain'},
                                        {
                                            name: 'ExerciseScreen',
                                            params: {exercise, exercises, currentExerciseIndex, completedSets, planUuid},
                                        },
                                    ],
                                },
                            },
                        ],
                    },
                },
            ],
        } as never);
        if (data.navigationRequestId) lastHandledNotificationId = data.navigationRequestId;
        pendingExerciseNotification = null;
    } catch (error) {
        console.warn('Could not open exercise from notification:', error);
        pendingExerciseNotification = null;
    }
}
