import notifee, {Event, EventType} from '@notifee/react-native';
import store from '../../../store';
import {addBreakTime, clearBreak, pauseBreak, resumeBreak} from '../../../store/currentTrainingSlice';
import {BREAK_EXTRA_TIME, BreakAction} from '../../../hooks/useBreakTimer';
import {navigateFromNotification, navigationRef} from '../RootNavigation';

const skipBreak = async () => {
    store.dispatch(clearBreak());
    if (navigationRef.isReady() && navigationRef.getCurrentRoute()?.name === 'BreakScreen') navigationRef.goBack();
    // W tle ekran przerwy może się odmontować dopiero po powrocie do aplikacji
    await notifee.stopForegroundService();
};

export async function handleNotificationEvent({type, detail}: Event) {
    const {notification, pressAction} = detail;
    if (type === EventType.PRESS) {
        navigateFromNotification(notification?.data);
        return;
    }
    if (type !== EventType.ACTION_PRESS) return;

    switch (pressAction?.id) {
        case BreakAction.AddTime:
            store.dispatch(addBreakTime(BREAK_EXTRA_TIME));
            break;
        case BreakAction.Pause:
            store.dispatch(pauseBreak());
            break;
        case BreakAction.Resume:
            store.dispatch(resumeBreak());
            break;
        case BreakAction.Skip:
            await skipBreak();
            break;
        case BreakAction.Open:
            navigateFromNotification(notification?.data);
            if (notification?.id) await notifee.cancelNotification(notification.id);
            break;
    }
}
