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

const barIcon = [
    {name: 'rocket', family: IconFontEnum.Entypo},
    {name: 'rise', family: IconFontEnum.AntDesign},
    {name: 'bell', family: IconFontEnum.Entypo},
    {name: 'trophy', family: IconFontEnum.FontAwesome5},
    {name: 'energy', family: IconFontEnum.SimpleLineIcons},
    {name: 'hourglass', family: IconFontEnum.AntDesign},
    {name: 'leaf', family: IconFontEnum.FontAwesome5},
    {name: 'aim', family: IconFontEnum.AntDesign},
    {name: 'compass', family: IconFontEnum.AntDesign},
    {name: 'crown', family: IconFontEnum.FontAwesome5},
    {name: 'headphones-alt', family: IconFontEnum.FontAwesome5},
    {name: 'fire', family: IconFontEnum.FontAwesome5},
    {name: 'heart', family: IconFontEnum.FontAwesome},
];

const ExerciseBar = ({exercise, onPress, containerStyle}: ExerciseBar) => {
    const {t} = useTranslation();
    const randomIndex = Math.floor(Math.random() * barIcon.length);

    return (
        <TouchableOpacity onPress={onPress} style={[style.main, containerStyle]}>
            <CustomIcon name={barIcon[randomIndex].name} size={40} color={'#4A4A4A'} font={barIcon[randomIndex].family} />
            <View style={style.textWrapper}>
                <Text style={style.exerciseName}>{exercise.name ?? 'unknown'}</Text>
                <Text style={style.exerciseAddon}>{`${exercise?.sets?.length ?? '0'} ${t('exercises')}`}</Text>
            </View>
            <CustomIcon name="chevron-right" size={40} color={'#4A4A4A'} font={IconFontEnum.Entypo} />
        </TouchableOpacity>
    );
};

export default ExerciseBar;
