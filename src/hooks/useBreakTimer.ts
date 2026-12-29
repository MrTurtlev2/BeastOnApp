import {useEffect, useRef, useState} from 'react';
import {useTranslation} from 'react-i18next';
import i18n from '../language/i18n';
import notifee, {AndroidImportance, AndroidStyle, AndroidVisibility} from '@notifee/react-native';
import store, {useAppSelector} from '../store';
import {CurrentBreak, getBreakMsLeft, getNextSet} from '../store/currentTrainingSlice';
import {formatSets} from '../helpers/formatSets';
import {Colors} from '../constants/Colors';

export const BREAK_DURATION = 20;
export const BREAK_EXTRA_TIME = 30;

export enum BreakAction {
    AddTime = 'add_30s',
    Pause = 'pause_break',
    Resume = 'resume_break',
    Skip = 'skip_break',
    Open = 'open_exercise',
}

const NOTIFICATION_ID = 'break_timer_notification';
const END_NOTIFICATION_ID = 'break_end_notification';
const TIMER_CHANNEL_ID = 'break_timer_muted_channel';
const OLD_TIMER_CHANNEL_ID = 'break_timer_public_silent_channel';
const END_CHANNEL_ID = 'break_end_public_channel';
const LAUNCH_ACTIVITY = 'com.beaston.app.MainActivity';

const APPEARANCE = {color: Colors.white, visibility: AndroidVisibility.PUBLIC};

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

const escapeHtml = (text: string) => text.replace(/&/g, '&amp;').replace(/</g, '&lt;');

const getAction = (title: string, id: BreakAction, launchActivity?: string) => ({
    title: `<font color="${Colors.lightPink}">${title}</font>`,
    pressAction: {id, launchActivity},
});

const getNextSetTexts = () => {
    const {session} = store.getState().currentTraining;
    if (!session) return null;
    const {exerciseName, set, setNumber, setsCount} = getNextSet(session);
    return {
        exerciseName: escapeHtml(exerciseName),
        progress: i18n.t('setProgress', {current: setNumber, total: setsCount}),
        load: formatSets([set]),
    };
};

const prepareNotifications = async () => {
    await notifee.requestPermission();
    await notifee.deleteChannel(OLD_TIMER_CHANNEL_ID);
    // Kanał LOW jest "cichy" i Android może go ukryć na ekranie blokady. DEFAULT bez pola sound jest widoczny i nie gra
    await notifee.createChannel({
        id: TIMER_CHANNEL_ID,
        name: i18n.t('breakChannel'),
        importance: AndroidImportance.DEFAULT,
        visibility: AndroidVisibility.PUBLIC,
        vibration: false,
        lights: false,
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

    const displayTimerNotification = async (remaining: number, {duration, endsAt, pausedMsLeft}: CurrentBreak) => {
        const isPaused = pausedMsLeft !== null;
        const notificationKey = `${remaining}/${duration}/${isPaused}`;
        if (!areNotificationsReady.current || lastNotification.current === notificationKey) return;
        lastNotification.current = notificationKey;
        const nextSet = getNextSetTexts();
        const body = nextSet ? `${t('nextSet')}: ${nextSet.exerciseName}<br>${nextSet.progress} · ${nextSet.load}` : '';
        await notifee.displayNotification({
            id: NOTIFICATION_ID,
            title: t('breakInProgress'),
            subtitle: isPaused ? `${t('pause')} · ${formatTime(remaining)}` : undefined,
            body,
            data: {destination: 'Training'},
            android: {
                channelId: TIMER_CHANNEL_ID,
                ongoing: true,
                onlyAlertOnce: true,
                asForegroundService: true,
                ...APPEARANCE,
                style: {type: AndroidStyle.BIGTEXT, text: body},
                ...(!isPaused && {showChronometer: true, chronometerDirection: 'down' as const, timestamp: endsAt}),
                progress: {max: duration, current: Math.max(0, duration - remaining), indeterminate: false},
                pressAction: {id: 'open_break', launchActivity: LAUNCH_ACTIVITY},
                actions: [
                    getAction(`+${BREAK_EXTRA_TIME} s`, BreakAction.AddTime),
                    isPaused ? getAction(t('resume'), BreakAction.Resume) : getAction(t('pause'), BreakAction.Pause),
                    getAction(t('skip'), BreakAction.Skip),
                ],
            },
        });
        // Ekran mógł zniknąć albo przerwa się skończyć, zanim powiadomienie się pokazało
        if (!isMounted.current || !store.getState().currentTraining.session?.currentBreak) await notifee.stopForegroundService();
    };

    const displayEndNotification = async () => {
        const nextSet = getNextSetTexts();
        await notifee.stopForegroundService();
        await notifee.cancelNotification(NOTIFICATION_ID);
        await notifee.displayNotification({
            id: END_NOTIFICATION_ID,
            title: `${t('breakEndTitle')} 🦍`,
            body: nextSet ? `${nextSet.exerciseName} · ${nextSet.progress.toLowerCase()} · ${nextSet.load}` : undefined,
            data: {destination: 'Training', navigationRequestId: Date.now().toString()},
            android: {
                channelId: END_CHANNEL_ID,
                importance: AndroidImportance.HIGH,
                onlyAlertOnce: true,
                ...APPEARANCE,
                pressAction: {id: BreakAction.Open, launchActivity: LAUNCH_ACTIVITY},
                actions: [getAction(t('open'), BreakAction.Open, LAUNCH_ACTIVITY)],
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
                await displayTimerNotification(remaining, latestBreak);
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
