import {TouchableOpacity} from 'react-native';
import {useTranslation} from 'react-i18next';
import CustomIcon from '../../../common/customIcon/CustomIcon';
import ExerciseBar from '../../homeScreen/elements/ExerciseBar/ExerciseBar';
import {IconFontEnum, IExercise} from '../../../../constants/interfaces';
import {Colors} from '../../../../constants/Colors';

interface INewExerciseBar {
    exercise: IExercise;
    index: number;
    onPress: () => void;
    isEditMode: boolean;
    onDelete: () => void;
}

const NewExerciseBar = ({index, exercise, onPress, isEditMode, onDelete}: INewExerciseBar) => {
    const {t} = useTranslation();

    const deleteButton = (
        <TouchableOpacity
            onPress={onDelete}
            hitSlop={12}
            accessibilityRole="button"
            accessibilityLabel={`${t('removeExercise')}: ${exercise.name}`}>
            <CustomIcon name="trash-2" size={24} color={Colors.lightPink} font={IconFontEnum.Feather} />
        </TouchableOpacity>
    );

    return <ExerciseBar exercise={exercise} index={index} onPress={onPress} rightElement={isEditMode ? deleteButton : undefined} />;
};

export default NewExerciseBar;
