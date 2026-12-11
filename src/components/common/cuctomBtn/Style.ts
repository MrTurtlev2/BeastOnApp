import {StyleSheet, TextStyle, ViewStyle} from 'react-native';
import {Colors} from '../../../constants/Colors';
import {Fonts} from '../../../constants/Fonts';
import {simpleShadow} from '../../../constants/GlobalStyles';

const text: TextStyle = {
    fontSize: 16,
    fontFamily: Fonts.regular,
};
const button: ViewStyle = {
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 16,
    marginVertical: 10,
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
});
