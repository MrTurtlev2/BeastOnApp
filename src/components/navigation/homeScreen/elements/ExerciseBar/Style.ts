import {StyleSheet} from 'react-native';
import {Colors} from '../../../../../constants/Colors';
import {Fonts} from '../../../../../constants/Fonts';
import {barShadow} from '../../../../../constants/GlobalStyles';

export const style = StyleSheet.create({
    main: {
        borderRadius: 10,
        backgroundColor: Colors.bgGrey,
        paddingVertical: 30,
        paddingHorizontal: 15,
        marginBottom: 30,
        alignItems: 'center',
        flexDirection: 'row',
        justifyContent: 'space-between',
        ...barShadow,
    },
    textWrapper: {
        flex: 1,
        paddingHorizontal: 20,
    },
    exerciseName: {
        fontSize: 20,
        fontFamily: Fonts.regular,
        color: Colors.white,
    },
    exerciseAddon: {
        fontSize: 20,
        fontFamily: Fonts.light,
        color: Colors.white,
    },
});
