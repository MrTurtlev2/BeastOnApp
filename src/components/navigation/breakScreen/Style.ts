import {StyleSheet} from 'react-native';
import {Colors} from '../../../constants/Colors';
import {Fonts} from '../../../constants/Fonts';

export const TIMER_SIZE = 240;

export const styles = StyleSheet.create({
    skipBtn: {
        position: 'absolute',
        right: 20,
        zIndex: 1,
        width: 'auto',
    },
    timerContainer: {
        alignSelf: 'center',
        width: TIMER_SIZE,
        height: TIMER_SIZE,
        justifyContent: 'center',
        alignItems: 'center',
    },
    timerContent: {
        position: 'absolute',
        alignItems: 'center',
    },
    timer: {
        fontSize: 52,
        letterSpacing: 3,
        fontFamily: Fonts.Marker,
        color: Colors.white,
    },
    timerSubtitle: {
        fontSize: 16,
        fontFamily: Fonts.regular,
        color: Colors.mutedText,
        textTransform: 'uppercase',
    },
    motivation: {
        marginTop: 24,
        fontSize: 15,
        lineHeight: 21,
        fontFamily: Fonts.regular,
        color: Colors.lightGrey,
        textAlign: 'center',
        textTransform: 'uppercase',
    },
    buttons: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'flex-end',
        justifyContent: 'center',
        gap: 20,
    },
    disabledBtn: {
        opacity: 0.4,
    },
    playIcon: {
        marginLeft: 5,
    },
});
