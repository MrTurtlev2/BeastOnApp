import {ReactNode} from 'react';
import {style} from './Style';
import {Text, TouchableOpacity, View} from 'react-native';
import {IconFontEnum, IExercise, IExerciseSet} from '../../../../../constants/interfaces';
import CustomIcon from '../../../../common/customIcon/CustomIcon';
import {Colors} from '../../../../../constants/Colors';
import {usePlural} from '../../../../../hooks/usePlural';

interface IExerciseBar {
    exercise: IExercise;
    index: number;
    onPress: () => void;
    rightElement?: ReactNode;
}

const formatRange = (values: number[]) => {
    const min = Math.min(...values);
    const max = Math.max(...values);
    return min === max ? `${min}` : `${min}–${max}`;
};

const formatSets = (sets: IExerciseSet[]) =>
    `${formatRange(sets.map(set => set.weight))} kg × ${formatRange(sets.map(set => set.repetitions))}`;

const ExerciseBar = ({exercise, index, onPress, rightElement}: IExerciseBar) => {
    const plural = usePlural();
    const sets = exercise.sets ?? [];

    return (
        <TouchableOpacity onPress={onPress} style={style.main}>
            <Text style={style.index}>{index}</Text>
            <View style={style.textWrapper}>
                <Text style={style.exerciseName} numberOfLines={2}>
                    {exercise.name}
                </Text>
                <Text style={style.exerciseAddon}>
                    {plural('sets', sets.length)}
                    {sets.length > 0 && ` · ${formatSets(sets)}`}
                </Text>
            </View>
            {rightElement ?? <CustomIcon name="chevron-right" size={24} color={Colors.mutedText} font={IconFontEnum.Feather} />}
        </TouchableOpacity>
    );
};

export default ExerciseBar;
