import {StyleSheet, Text, View} from 'react-native';
import {useTranslation} from 'react-i18next';
import CircleBtn from '../../../common/CircleBtn/CircleBtn';
import {Colors} from '../../../../constants/Colors';
import {Fonts} from '../../../../constants/Fonts';
import {useAppDispatch} from '../../../../store';
import {addBreakTime} from '../../../../store/currentTrainingSlice';
import {BREAK_EXTRA_TIME, useBreakTimer} from '../../../../hooks/useBreakTimer';

const BreakTimerCard = ({nextExerciseName}: {nextExerciseName: string}) => {
    const {t} = useTranslation();
    const dispatch = useAppDispatch();
    const {currentBreak, secondsLeft, formattedTime} = useBreakTimer();
    const percentLeft = currentBreak ? Math.min(100, (secondsLeft / currentBreak.duration) * 100) : 0;

    return (
        <View style={styles.main}>
            <View style={styles.row}>
                <View style={styles.textWrapper}>
                    <Text style={styles.label} numberOfLines={2}>
                        {t('breakBefore')} <Text style={styles.exerciseName}>{nextExerciseName}</Text>
                    </Text>
                    <Text style={styles.time}>{formattedTime}</Text>
                </View>
                <CircleBtn
                    size={64}
                    text={`+${BREAK_EXTRA_TIME}s`}
                    textSize={18}
                    onPress={() => dispatch(addBreakTime(BREAK_EXTRA_TIME))}
                    accessibilityLabel={t('addBreakTime')}
                />
            </View>
            <View style={styles.track}>
                <View style={[styles.fill, {width: `${percentLeft}%`}]} />
            </View>
        </View>
    );
};

export default BreakTimerCard;

const styles = StyleSheet.create({
    main: {
        gap: 12,
        paddingVertical: 14,
        paddingHorizontal: 16,
        borderRadius: 16,
        borderWidth: 1,
        borderColor: Colors.borderGrey,
        backgroundColor: Colors.cardGrey,
    },
    row: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
    },
    textWrapper: {
        flex: 1,
    },
    label: {
        fontSize: 14,
        fontFamily: Fonts.regular,
        color: Colors.mutedText,
    },
    exerciseName: {
        fontFamily: Fonts.bold,
        color: Colors.dirtyWhite,
    },
    time: {
        fontSize: 34,
        fontFamily: Fonts.Marker,
        color: Colors.dirtyWhite,
    },
    track: {
        height: 6,
        borderRadius: 3,
        backgroundColor: Colors.borderGrey,
        overflow: 'hidden',
    },
    fill: {
        height: 6,
        borderRadius: 3,
        backgroundColor: Colors.pink,
    },
});
