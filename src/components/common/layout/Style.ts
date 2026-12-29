import {Dimensions, ImageStyle, StyleSheet, ViewStyle} from 'react-native';
import {Colors} from '../../../constants/Colors';
import {Fonts} from '../../../constants/Fonts';

const bgImageBase: ImageStyle = {
    opacity: 0.6,
    position: 'absolute',
};

const absoluteBtnBase: ViewStyle = {
    position: 'absolute',
    zIndex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    width: 48,
    height: 48,
    borderRadius: 14,
    backgroundColor: Colors.cardGrey,
};
export const style = StyleSheet.create({
    main: {
        flex: 1,
        backgroundColor: Colors.bgGrey,
        // alignItems: 'center',
    },
    bgImageLeftTop: {
        ...bgImageBase,
        height: 400,
        width: 400,
        top: 0,
        left: 0,
    },
    bgImageRightCenter: {
        ...bgImageBase,
        right: 0,
        width: 250,
        height: 450,
        top: 80,
    },
    bgImageTopCenter: {
        ...bgImageBase,
        left: 0,
        width: Dimensions.get('window').width,
        top: 80,
    },
    bgImageLeftBottom: {
        ...bgImageBase,
        left: 0,
        bottom: 0,
    },
    bgImageBreak: {
        position: 'absolute',
        top: 80,
        width: '100%',
        height: 420,
    },
    burgerBtn: {
        position: 'absolute',
        zIndex: 1,
        right: 20,
    },
    backArrowBtn: {
        ...absoluteBtnBase,
        left: 20,
    },
    backLabel: {
        position: 'absolute',
        zIndex: 1,
        left: 84,
        right: 20,
        lineHeight: 48,
        fontSize: 16,
        fontFamily: Fonts.regular,
        color: Colors.mutedText,
    },
});
