import {StyleSheet} from 'react-native';
import {Colors} from '../../../constants/Colors';
import {Fonts} from '../../../constants/Fonts';

export const style = StyleSheet.create({
    content: {
        flexGrow: 1,
        paddingHorizontal: 20,
        gap: 16,
    },
    bottomBtn: {
        marginTop: 18,
    },
    spacer: {
        flex: 1,
    },
    title: {
        fontSize: 32,
        fontFamily: Fonts.Marker,
        color: Colors.dirtyWhite,
    },
    centeredTitle: {
        textAlign: 'center',
        textTransform: 'uppercase',
    },
    subtitle: {
        fontSize: 16,
        fontFamily: Fonts.regular,
        color: Colors.mutedText,
        textAlign: 'center',
    },
    setProgress: {
        fontSize: 18,
        fontFamily: Fonts.bold,
        color: Colors.dirtyWhite,
    },
});
