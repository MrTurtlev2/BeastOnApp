import {StyleSheet} from 'react-native';
import {Colors} from '../../../constants/Colors';
import {Fonts} from '../../../constants/Fonts';

export const style = StyleSheet.create({
    container: {
        flexGrow: 1,
        alignItems: 'center',
    },
    title: {
        height: 130,
    },
    powerBtn: {
        marginTop: 50,
        marginBottom: 40,
    },
    spacer: {
        flexGrow: 1,
        minHeight: 14,
    },
    registerBtn: {
        minHeight: 44,
        justifyContent: 'center',
        paddingHorizontal: 16,
    },
    registerText: {
        fontSize: 16,
        fontFamily: Fonts.regular,
        color: Colors.mutedText,
    },
    registerLink: {
        fontFamily: Fonts.bold,
        color: Colors.lightPink,
    },
});
