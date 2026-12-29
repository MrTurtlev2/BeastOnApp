import {Pressable, TextInput, View} from 'react-native';
import {Styles} from './Style';
import {Colors} from '../../../constants/Colors';
import CustomIcon from '../customIcon/CustomIcon';
import {IconFontEnum, ICustomInput} from '../../../constants/interfaces';
import {useState} from 'react';
import {useTranslation} from 'react-i18next';

const CustomInput = ({
    onChangeText,
    value,
    keyboardType = 'default',
    placeholder,
    iconName = 'person',
    iconFont,
    iconSize,
    iconColor,
    containerStyle,
    secureTextEntry = false,
    autoComplete = 'off',
    textContentType,
    importantForAutofill = 'no',
    size = 'default',
    accessibilityLabel = placeholder,
}: ICustomInput) => {
    const {t} = useTranslation();
    const styles = Styles(size);
    const [isSecureTextEntry, setIsSecureTextEntry] = useState(secureTextEntry);

    const changePasswordVisibility = (): void => {
        setIsSecureTextEntry(prev => !prev);
    };

    return (
        <View style={[styles.wrapper, containerStyle]}>
            {iconFont && <CustomIcon name={iconName} font={iconFont} size={iconSize || 24} color={iconColor || Colors.lightPink} />}
            <TextInput
                placeholderTextColor={Colors.lightGrey}
                accessibilityLabel={accessibilityLabel}
                placeholder={placeholder}
                style={styles.input}
                onChangeText={onChangeText}
                value={value}
                keyboardType={keyboardType}
                importantForAutofill={importantForAutofill}
                textContentType={textContentType}
                autoComplete={autoComplete}
                secureTextEntry={isSecureTextEntry}
            />
            {secureTextEntry && (
                <Pressable
                    onPress={changePasswordVisibility}
                    hitSlop={12}
                    accessibilityRole="button"
                    accessibilityLabel={t(isSecureTextEntry ? 'showPassword' : 'hidePassword')}>
                    <CustomIcon
                        name={isSecureTextEntry ? 'eye' : 'eye-with-line'}
                        font={IconFontEnum.Entypo}
                        size={24}
                        color={Colors.lightPink}
                    />
                </Pressable>
            )}
        </View>
    );
};

export default CustomInput;
