import {StyleSheet, TextStyle, ViewStyle} from 'react-native';
import {Colors} from '../../../constants/Colors';
import {Fonts} from '../../../constants/Fonts';
import {simpleShadow} from '../../../constants/GlobalStyles';

const text: TextStyle = {
    fontSize: 16,
    fontFamily: Fonts.regular,
};
const button: ViewStyle = {
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    minHeight: 56,
    paddingVertical: 16,
    marginVertical: 6,
    width: '100%',
    overflow: 'hidden',
};

const primaryMain: ViewStyle = {
    ...button,
    backgroundColor: Colors.pink,
    shadowOpacity: 0.8,
    shadowRadius: 6,
    shadowOffset: {
        width: 2,
        height: 3,
    },
    ...simpleShadow,
};

export const styles = StyleSheet.create({
    primaryMain: {
        ...primaryMain,
    },
    secondaryAdd: {
        ...button,
        borderWidth: 1,
        borderColor: Colors.pink,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#101010',
    },
    specialClaw: {
        ...primaryMain,
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 12,
        justifyContent: 'space-between',
        paddingHorizontal: 20,
    },
    specialTimer: {
        ...primaryMain,
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 12,
        justifyContent: 'space-between',
        paddingHorizontal: 20,
    },
    secondaryMain: {
        ...button,
        borderWidth: 1,
        borderColor: Colors.pink,
        backgroundColor: Colors.bgGrey,
    },
    googleMain: {
        ...button,
        flexDirection: 'row',
        gap: 12,
        paddingVertical: 8,
        borderWidth: 1,
        borderColor: Colors.borderGrey,
        backgroundColor: Colors.cardGrey,
    },
    textMain: {
        ...button,
        minHeight: 44,
        paddingVertical: 10,
    },
    disabledMain: {
        backgroundColor: Colors.disabledRed,
        boxShadow: [],
    },
    disabledText: {
        color: Colors.lightGrey,
    },
    primaryText: {
        ...text,
        color: Colors.white,
        textTransform: 'uppercase',
    },
    secondaryText: {
        ...text,
        color: Colors.pink,
        fontSize: 18,
    },
    removeText: {
        ...text,
        color: Colors.lightPink,
    },
    googleText: {
        ...text,
        color: Colors.white,
    },
    textOnly: {
        ...text,
        color: Colors.lightPink,
        fontFamily: Fonts.bold,
    },
});
