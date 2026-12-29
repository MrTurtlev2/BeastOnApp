import {StyleSheet} from 'react-native';
import {Colors} from '../../../../../constants/Colors';
import {Fonts} from '../../../../../constants/Fonts';

export const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        gap: 4,
    },
    day: {
        flex: 1,
        maxWidth: 44,
        height: 64,
        alignItems: 'center',
        justifyContent: 'center',
        gap: 8,
        borderRadius: 14,
        borderWidth: 1,
        borderColor: Colors.borderGrey,
        backgroundColor: Colors.cardGrey,
        overflow: 'hidden',
    },
    selectedBackground: {
        ...StyleSheet.absoluteFill,
        backgroundColor: Colors.pink,
    },
    dayText: {
        fontSize: 15,
        fontFamily: Fonts.bold,
        color: Colors.dirtyWhite,
    },
    dot: {
        width: 6,
        height: 6,
        borderRadius: 3,
    },
    plannedDot: {
        backgroundColor: Colors.lightPink,
    },
    selectedDot: {
        backgroundColor: Colors.white,
    },
});
