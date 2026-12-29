import {StyleSheet} from 'react-native';
import {Colors} from '../../../constants/Colors';

export const styles = StyleSheet.create({
    container: {
        alignItems: 'center',
    },
    title: {
        height: 110,
    },
    validatorCard: {
        width: '100%',
        marginTop: 7,
        paddingVertical: 14,
        paddingHorizontal: 16,
        borderRadius: 16,
        borderWidth: 1,
        borderColor: Colors.borderGrey,
        backgroundColor: Colors.inputGrey,
    },
    validators: {
        flexDirection: 'row',
        flexWrap: 'wrap',
    },
    powerBtn: {
        marginTop: 44,
        marginBottom: 34,
    },
});
