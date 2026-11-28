import {style} from './Style';
import {Text, TouchableOpacity, View, ViewStyle} from 'react-native';
import {IconFontEnum, IExercise} from '../../../../../constants/interfaces';
import CustomIcon from '../../../../common/customIcon/CustomIcon';
import {useTranslation} from 'react-i18next';

interface ExerciseBar {
    exercise: IExercise;
    onPress: () => void;
    containerStyle?: ViewStyle;
}

export default function ExerciseBar({exercise, onPress, containerStyle}: ExerciseBar) {
    const {t} = useTranslation();
    return (
        <TouchableOpacity onPress={onPress} style={[style.main, containerStyle]}>
            <CustomIcon name="weight-lifter" size={40} color={'#4A4A4A'} font={IconFontEnum.MaterialCommunityIcons} />
            <View style={style.textWrapper}>
                <Text style={style.exerciseName}>{exercise.name ?? 'unknown'}</Text>
                <Text style={style.exerciseAddon}>{`${exercise?.sets?.length} ${t('exercises')}`}</Text>
            </View>
            <CustomIcon name="chevron-right" size={40} color={'#4A4A4A'} font={IconFontEnum.Entypo} />
        </TouchableOpacity>
    );
}
