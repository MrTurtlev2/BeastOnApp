import {StyleSheet, Text, View} from 'react-native';
import {useTranslation} from 'react-i18next';
import CircleBtn from '../../../common/CircleBtn/CircleBtn';
import CustomIcon from '../../../common/customIcon/CustomIcon';
import {IconFontEnum} from '../../../../constants/interfaces';
import {Colors} from '../../../../constants/Colors';
import {Fonts} from '../../../../constants/Fonts';

interface ISetValueStepper {
    label: string;
    value: number;
    step: number;
    min: number;
    onChange: (value: number) => void;
}

const SetValueStepper = ({label, value, step, min, onChange}: ISetValueStepper) => {
    const {t} = useTranslation();

    return (
        <View style={styles.main}>
            <CircleBtn
                size={52}
                bgColor={Colors.borderGrey}
                icon={<CustomIcon name="minus" font={IconFontEnum.Entypo} size={28} />}
                onPress={() => onChange(Math.max(min, value - step))}
                accessibilityLabel={`${t('less')}: ${label}`}
            />
            <View style={styles.valueWrapper}>
                <Text style={styles.value} numberOfLines={1} adjustsFontSizeToFit>
                    {value}
                </Text>
                <Text style={styles.label}>{label}</Text>
            </View>
            <CircleBtn
                size={52}
                bgColor={Colors.borderGrey}
                icon={<CustomIcon name="plus" font={IconFontEnum.Entypo} size={28} />}
                onPress={() => onChange(value + step)}
                accessibilityLabel={`${t('more')}: ${label}`}
            />
        </View>
    );
};

export default SetValueStepper;

const styles = StyleSheet.create({
    main: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
        padding: 20,
        borderRadius: 20,
        backgroundColor: Colors.cardGrey,
    },
    valueWrapper: {
        flex: 1,
        alignItems: 'center',
    },
    value: {
        fontSize: 64,
        fontFamily: Fonts.bold,
        color: Colors.dirtyWhite,
    },
    label: {
        fontSize: 16,
        fontFamily: Fonts.regular,
        color: Colors.mutedText,
    },
});
