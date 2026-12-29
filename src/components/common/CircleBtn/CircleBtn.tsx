import {ActivityIndicator, Text, TouchableOpacity, View} from 'react-native';
import {style} from './Style';
import {Colors} from '../../../constants/Colors';
import {ICircleBtn} from '../../../constants/interfaces';

export default function CircleBtn({
    icon,
    customStyle,
    onPress,
    text,
    isLoading = false,
    textColor,
    bgColor,
    borderColor,
    size = 100,
    textSize,
    accessibilityLabel,
}: ICircleBtn) {
    return (
        <View style={[style.btnShadow, {width: size, height: size, borderRadius: size / 2}, customStyle]}>
            <TouchableOpacity
                disabled={!onPress}
                accessibilityRole="button"
                accessibilityLabel={accessibilityLabel}
                activeOpacity={onPress ? 0.2 : 1}
                onPress={onPress}
                style={[
                    style.main,
                    {
                        width: size,
                        height: size,
                        borderRadius: size / 2,
                    },
                    bgColor && {backgroundColor: bgColor},
                    borderColor && {borderWidth: 1, borderColor},
                ]}>
                {!isLoading && icon}
                {text && !isLoading && (
                    <Text style={[style.text, textColor && {color: textColor}, textSize && {fontSize: textSize}]}>{text}</Text>
                )}
                {isLoading && <ActivityIndicator size={'large'} color={Colors.pink} />}
            </TouchableOpacity>
        </View>
    );
}
