import {StyleSheet} from 'react-native';
import {Colors} from '../../../constants/Colors';
import {Fonts} from '../../../constants/Fonts';

export const style = StyleSheet.create({
    header: {
        paddingHorizontal: 20,
        gap: 20,
    },
    titleWrapper: {
        height: 72,
        paddingRight: 60,
    },
    planName: {
        fontSize: 32,
        fontFamily: Fonts.Marker,
        color: Colors.dirtyWhite,
        textTransform: 'uppercase',
    },
    planInfo: {
        fontSize: 16,
        fontFamily: Fonts.regular,
        color: Colors.mutedText,
    },
    dayName: {
        textTransform: 'capitalize',
    },
    listContent: {
        flexGrow: 1,
        gap: 20,
        paddingTop: 20,
        paddingHorizontal: 20,
    },
    moreOptionsBtn: {
        position: 'absolute',
        right: 20,
    },
});
