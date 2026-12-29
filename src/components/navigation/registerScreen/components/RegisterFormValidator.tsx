import {StyleSheet, Text, View} from 'react-native';
import CustomIcon from '../../../common/customIcon/CustomIcon';
import {IconFontEnum} from '../../../../constants/interfaces';
import {Colors} from '../../../../constants/Colors';
import {Fonts} from '../../../../constants/Fonts';

interface IRegisterFormValidator {
    isValid: boolean;
    text: string;
}

const RegisterFormValidator = ({isValid, text}: IRegisterFormValidator) => {
    return (
        <View style={styles.main}>
            <CustomIcon
                name={isValid ? 'check' : 'dot-single'}
                font={IconFontEnum.Entypo}
                size={18}
                color={isValid ? Colors.lightPink : Colors.lightGrey}
            />
            <Text style={[styles.text, isValid && styles.textValid]}>{text}</Text>
        </View>
    );
};

export default RegisterFormValidator;

const styles = StyleSheet.create({
    main: {
        width: '50%',
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
        paddingVertical: 4,
    },
    text: {
        flex: 1,
        fontSize: 13,
        fontFamily: Fonts.regular,
        color: Colors.mutedText,
    },
    textValid: {
        color: Colors.dirtyWhite,
    },
});
