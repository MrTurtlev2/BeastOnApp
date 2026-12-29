import {StyleSheet} from 'react-native';
import {Colors} from '../../../../../constants/Colors';
import {Fonts} from '../../../../../constants/Fonts';

export const style = StyleSheet.create({
    main: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 16,
        padding: 16,
        borderRadius: 16,
        borderWidth: 1,
        borderColor: Colors.borderGrey,
        backgroundColor: Colors.cardGrey,
    },
    index: {
        minWidth: 24,
        textAlign: 'center',
        fontSize: 28,
        fontFamily: Fonts.Marker,
        color: Colors.lightPink,
    },
    textWrapper: {
        flex: 1,
        gap: 4,
    },
    exerciseName: {
        fontSize: 17,
        fontFamily: Fonts.bold,
        color: Colors.dirtyWhite,
    },
    exerciseAddon: {
        fontSize: 14,
        fontFamily: Fonts.regular,
        color: Colors.mutedText,
    },
});
