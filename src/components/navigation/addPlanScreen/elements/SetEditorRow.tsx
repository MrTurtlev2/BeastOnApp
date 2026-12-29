import {StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import {useTranslation} from 'react-i18next';
import CustomInput from '../../../common/customInput/CustomInput';
import CustomIcon from '../../../common/customIcon/CustomIcon';
import {IconFontEnum} from '../../../../constants/interfaces';
import {Colors} from '../../../../constants/Colors';
import {Fonts} from '../../../../constants/Fonts';

interface ISetEditorRow {
    index: number;
    weight: string;
    repetitions: string;
    onChange: (field: 'weight' | 'repetitions', value: string) => void;
    onDelete: () => void;
}

const SetEditorRow = ({index, weight, repetitions, onChange, onDelete}: ISetEditorRow) => {
    const {t} = useTranslation();
    const setLabel = `${t('setsOne')} ${index}`;

    return (
        <View style={styles.main}>
            <Text style={styles.index}>{index}</Text>
            <CustomInput
                value={weight}
                onChangeText={text => onChange('weight', text.replace(',', '.'))}
                placeholder="0"
                accessibilityLabel={`${t('weightLabel')}, ${setLabel}`}
                keyboardType="decimal-pad"
                size="small"
                containerStyle={styles.input}
            />
            <CustomInput
                value={repetitions}
                onChangeText={text => onChange('repetitions', text)}
                placeholder="0"
                accessibilityLabel={`${t('repetitionsLabel')}, ${setLabel}`}
                keyboardType="number-pad"
                size="small"
                containerStyle={styles.input}
            />
            <TouchableOpacity
                style={styles.deleteBtn}
                onPress={onDelete}
                accessibilityRole="button"
                accessibilityLabel={`${t('removeSet')} ${index}`}>
                <CustomIcon name="trash-2" size={24} color={Colors.lightPink} font={IconFontEnum.Feather} />
            </TouchableOpacity>
        </View>
    );
};

export default SetEditorRow;

const styles = StyleSheet.create({
    main: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
        paddingVertical: 10,
        paddingLeft: 16,
        paddingRight: 12,
        borderRadius: 16,
        borderWidth: 1,
        borderColor: Colors.borderGrey,
        backgroundColor: Colors.cardGrey,
    },
    index: {
        minWidth: 24,
        fontSize: 26,
        fontFamily: Fonts.Marker,
        color: Colors.lightPink,
        textAlign: 'center',
    },
    input: {
        flex: 1,
        width: 'auto',
    },
    deleteBtn: {
        width: 44,
        height: 52,
        alignItems: 'center',
        justifyContent: 'center',
    },
});
