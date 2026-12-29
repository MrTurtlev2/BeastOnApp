import {createNavigationContainerRef, ParamListBase} from '@react-navigation/native';
import store from '../../store';
import {getBreakMsLeft, isExerciseDone} from '../../store/currentTrainingSlice';

export const navigationRef = createNavigationContainerRef<ParamListBase>();

type NotificationData = {[key: string]: string | number | object | undefined};

let isTrainingNavigationPending = false;
let lastHandledNotificationId: string | undefined;

export function navigate(name: string, params?: any) {
    if (navigationRef.isReady()) {
        navigationRef.navigate(name as never, params as never);
    } else {
        console.warn('Navigation not ready yet');
    }
}

export function navigateFromNotification(data?: NotificationData) {
    if (data?.destination !== 'Training') return;

    const requestId = data.navigationRequestId as string | undefined;
    if (requestId && requestId === lastHandledNotificationId) return;
    lastHandledNotificationId = requestId;

    isTrainingNavigationPending = true;
    processPendingNotificationNavigation();
}

export function processPendingNotificationNavigation() {
    if (!isTrainingNavigationPending || !navigationRef.isReady()) return;
    isTrainingNavigationPending = false;

    const {currentTraining, user} = store.getState();
    const session = currentTraining.session;
    if (!session || !user.isLoggedIn) return;

    const isBreakBetweenSets = getBreakMsLeft(session.currentBreak) > 0 && !isExerciseDone(session, session.currentExerciseIndex);
    const routes = [{name: 'HomeMain'}, {name: 'ExerciseScreen'}, ...(isBreakBetweenSets ? [{name: 'BreakScreen'}] : [])];

    navigationRef.resetRoot({
        index: 0,
        routes: [
            {
                name: 'AppRoot',
                state: {
                    index: 0,
                    routes: [{name: 'Home', state: {index: routes.length - 1, routes}}],
                },
            },
        ],
    } as never);
}
