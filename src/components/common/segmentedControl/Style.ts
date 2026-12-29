import {StyleSheet} from 'react-native';
import {Colors} from '../../../constants/Colors';
import {Fonts} from '../../../constants/Fonts';

export const styles = StyleSheet.create({
    main: {
        flexDirection: 'row',
        gap: 4,
        padding: 4,
        borderRadius: 14,
        backgroundColor: Colors.inputGrey,
    },
    option: {
        flex: 1,
        minHeight: 48,
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: 11,
    },
    selectedOption: {
        backgroundColor: Colors.pink,
    },
    text: {
        fontSize: 16,
        fontFamily: Fonts.regular,
        color: Colors.mutedText,
    },
    selectedText: {
        color: Colors.white,
    },
});
