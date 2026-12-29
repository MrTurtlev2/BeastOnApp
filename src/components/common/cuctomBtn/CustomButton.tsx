import {ActivityIndicator, Pressable, Text, View, ViewStyle} from 'react-native';
import {styles} from './Style';
import {Colors} from '../../../constants/Colors';
import CustomIcon from '../customIcon/CustomIcon';
import {IconFontEnum} from '../../../constants/interfaces';
import ClawMarksSvg from '../../../assets/images/svg/common/ClawMarksSvg';

type CustomButtonTypes =
    | 'primary'
    | 'secondary'
    | 'secondary-add'
    | 'secondary-remove'
    | 'text'
    | 'special-claw'
    | 'special-timer'
    | 'google';

interface ICustomButton {
    onPress: () => void;
    text: string;
    type?: CustomButtonTypes;
    style?: ViewStyle;
    isLoading?: boolean;
    disabled?: boolean;
}

const buttonStyle = {
    primary: styles.primaryMain,
    secondary: styles.secondaryMain,
    'special-claw': styles.specialClaw,
    'special-timer': styles.specialTimer,
    'secondary-add': styles.secondaryAdd,
    'secondary-remove': styles.secondaryAdd,
    text: styles.textMain,
    google: styles.googleMain,
};
const textStyle = {
    primary: styles.primaryText,
    secondary: styles.secondaryText,
    'special-claw': styles.primaryText,
    'special-timer': styles.primaryText,
    'secondary-add': styles.secondaryText,
    'secondary-remove': styles.removeText,
    text: styles.textOnly,
    google: styles.googleText,
};

const CustomButton = ({onPress, text, type = 'primary', style, isLoading, disabled = false}: ICustomButton) => {
    return (
        <Pressable
            onPress={onPress}
            disabled={disabled}
            accessibilityRole="button"
            accessibilityState={{disabled}}
            style={[buttonStyle[type], disabled && styles.disabledMain, style]}>
            {type === 'secondary-add' && <CustomIcon name={'plus'} font={IconFontEnum.Entypo} style={{marginBottom: -3, marginRight: 5}} />}
            {type === 'secondary-remove' && (
                <CustomIcon name={'trash-2'} font={IconFontEnum.Feather} color={Colors.lightPink} size={20} style={{marginRight: 10}} />
            )}
            {type === 'special-timer' && <CustomIcon name={'clock-circle'} font={IconFontEnum.AntDesign} color={Colors.white} size={26} />}
            {type === 'special-claw' && (
                <View style={{height: 30, width: 30}}>
                    <ClawMarksSvg size={80} rotateType={type} style={{position: 'absolute', left: -45, top: -28, opacity: 0.8}} />
                </View>
            )}
            {type === 'google' && !isLoading && (
                <CustomIcon name={'google'} font={IconFontEnum.FontAwesome} color={Colors.white} size={22} />
            )}
            {isLoading ? (
                <ActivityIndicator color={Colors.white} size={'large'} />
            ) : (
                <Text style={[textStyle[type], disabled && styles.disabledText]}>{text}</Text>
            )}
            {(type === 'special-timer' || type === 'special-claw') && (
                <CustomIcon name="chevron-right" size={30} color={Colors.white} font={IconFontEnum.Entypo} />
            )}
        </Pressable>
    );
};

export default CustomButton;
