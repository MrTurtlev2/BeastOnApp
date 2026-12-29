import {StyleSheet} from 'react-native';
import {Colors} from '../../../constants/Colors';
import {Fonts} from '../../../constants/Fonts';

export const styles = StyleSheet.create({
    separatorWrapper: {
        width: '100%',
        flexDirection: 'row',
        alignItems: 'center',
        gap: 14,
        marginVertical: 14,
    },
    separatorLine: {
        flex: 1,
        height: 1,
        backgroundColor: Colors.borderGrey,
    },
    separatorText: {
        fontSize: 15,
        fontFamily: Fonts.regular,
        color: Colors.mutedText,
    },
});
