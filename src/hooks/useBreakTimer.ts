import {useEffect, useRef, useState} from 'react';
import {useTranslation} from 'react-i18next';
import i18n from '../language/i18n';
import notifee, {AndroidImportance, AndroidVisibility} from '@notifee/react-native';
import store, {useAppSelector} from '../store';
import {CurrentBreak, getBreakMsLeft} from '../store/currentTrainingSlice';

export const BREAK_DURATION = 20;
export const BREAK_EXTRA_TIME = 30;

const NOTIFICATION_ID = 'break_timer_notification';
const END_NOTIFICATION_ID = 'break_end_notification';
const TIMER_CHANNEL_ID = 'break_timer_public_silent_channel';
const END_CHANNEL_ID = 'break_end_public_channel';
const LAUNCH_ACTIVITY = 'com.beaston.app.MainActivity';

notifee.registerForegroundService(() => {
    return new Promise(() => {
        // Usługa działa w tle, dopóki nie wywołamy stopForegroundService()
    });
});

const getSecondsLeft = (currentBreak: CurrentBreak | null) => Math.ceil(getBreakMsLeft(currentBreak) / 1000);

const formatTime = (seconds: number) =>
    `${Math.floor(seconds / 60)
        .toString()
        .padStart(2, '0')}:${(seconds % 60).toString().padStart(2, '0')}`;

const prepareNotifications = async () => {
    await notifee.requestPermission();
    await notifee.createChannel({
        id: TIMER_CHANNEL_ID,
        name: i18n.t('breakChannel'),
        importance: AndroidImportance.LOW,
        visibility: AndroidVisibility.PUBLIC,
        sound: undefined,
        vibration: false,
    });
    await notifee.createChannel({
        id: END_CHANNEL_ID,
        name: i18n.t('breakEndChannel'),
        importance: AndroidImportance.HIGH,
        sound: 'default',
        vibration: true,
        visibility: AndroidVisibility.PUBLIC,
    });
};

/** Odlicza przerwę z reduxa i pokazuje jej powiadomienia. Działa, dopóki komponent jest zamontowany. */
export function useBreakTimer(onFinish?: () => void) {
    const {t} = useTranslation();
    const currentBreak = useAppSelector(state => state.currentTraining.session?.currentBreak ?? null);
    const [secondsLeft, setSecondsLeft] = useState(() => getSecondsLeft(currentBreak));
    const hasFinished = useRef(secondsLeft === 0);
    const isMounted = useRef(false);
    const areNotificationsReady = useRef(false);
    const lastNotification = useRef('');
    const onFinishRef = useRef(onFinish);
    onFinishRef.current = onFinish;

    const displayTimerNotification = async (remaining: number, duration: number) => {
        const notificationKey = `${remaining}/${duration}`;
        if (!areNotificationsReady.current || lastNotification.current === notificationKey) return;
        lastNotification.current = notificationKey;
        await notifee.displayNotification({
            id: NOTIFICATION_ID,
            title: `${t('breakInProgress')} 🦍`,
            body: `${t('timeLeft')}: ${formatTime(remaining)}`,
            data: {destination: 'Training'},
            android: {
                channelId: TIMER_CHANNEL_ID,
                ongoing: true,
                onlyAlertOnce: true,
                asForegroundService: true,
                visibility: AndroidVisibility.PUBLIC,
                progress: {max: duration, current: Math.max(0, duration - remaining), indeterminate: false},
                pressAction: {id: 'open_break', launchActivity: LAUNCH_ACTIVITY},
                actions: [{title: `+${BREAK_EXTRA_TIME}s`, pressAction: {id: 'add_30s'}}],
            },
        });
        // Ekran mógł zniknąć, zanim powiadomienie się pokazało
        if (!isMounted.current) await notifee.stopForegroundService();
    };

    const displayEndNotification = async () => {
        await notifee.stopForegroundService();
        await notifee.cancelNotification(NOTIFICATION_ID);
        await notifee.displayNotification({
            id: END_NOTIFICATION_ID,
            title: t('breakEndTitle'),
            body: t('breakEndDesc'),
            data: {destination: 'Training', navigationRequestId: Date.now().toString()},
            android: {
                channelId: END_CHANNEL_ID,
                importance: AndroidImportance.HIGH,
                onlyAlertOnce: true,
                visibility: AndroidVisibility.PUBLIC,
                pressAction: {id: 'open_exercise', launchActivity: LAUNCH_ACTIVITY},
            },
        });
    };

    // Czyta stan prosto ze store, żeby "+30s" z powiadomienia działało też w tle
    const tick = async () => {
        const latestBreak = store.getState().currentTraining.session?.currentBreak;
        if (!latestBreak) return;
        const remaining = getSecondsLeft(latestBreak);
        setSecondsLeft(remaining);
        try {
            if (remaining > 0) {
                hasFinished.current = false;
                await displayTimerNotification(remaining, latestBreak.duration);
                return;
            }
            if (hasFinished.current) return;
            hasFinished.current = true;
            lastNotification.current = '';
            onFinishRef.current?.();
            await displayEndNotification();
        } catch (error) {
            console.log('Notification error:', error);
        }
    };

    useEffect(() => {
        tick();
    }, [currentBreak]);

    useEffect(() => {
        isMounted.current = true;
        // Przerwa skończyła się, gdy ekran był zamknięty
        if (hasFinished.current) onFinishRef.current?.();

        prepareNotifications()
            .then(() => {
                areNotificationsReady.current = isMounted.current;
            })
            .catch(error => console.log('Notification error:', error));

        const interval = setInterval(tick, 1000);
        return () => {
            isMounted.current = false;
            areNotificationsReady.current = false;
            clearInterval(interval);
            notifee.stopForegroundService();
        };
    }, []);

    return {
        currentBreak,
        secondsLeft,
        formattedTime: formatTime(secondsLeft),
        isPaused: currentBreak?.pausedMsLeft != null,
    };
}
