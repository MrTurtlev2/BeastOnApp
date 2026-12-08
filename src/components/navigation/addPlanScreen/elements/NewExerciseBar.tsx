import {StyleSheet, Text, TouchableOpacity} from 'react-native';
import {Colors} from '../../../../constants/Colors';
import {Fonts} from '../../../../constants/Fonts';
import CustomIcon from '../../../common/customIcon/CustomIcon';
import {IconFontEnum} from '../../../../constants/interfaces';

interface ExerciseBar {
    exerciseName: string;
    onPress: () => void;
    index?: number;
}

const NewExerciseBar = ({index, exerciseName, onPress}: ExerciseBar) => {
    return (
        <TouchableOpacity onPress={onPress} style={style.main}>
            {index && <Text style={style.indexIndicator}>{index}</Text>}
            <Text numberOfLines={2} style={style.exerciseName}>
                {exerciseName}
            </Text>
            <CustomIcon name="trash-2" font={IconFontEnum.Feather} />
        </TouchableOpacity>
    );
};

const style = StyleSheet.create({
    main: {
        borderRadius: 10,
        backgroundColor: '#1C1C1C',
        paddingVertical: 20,
        paddingHorizontal: 20,
        marginBottom: 30,
        overflow: 'hidden',
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        borderColor: '#5D5D5D',
        borderWidth: 1,
        // ...barShadow,
    },
    indexIndicator: {
        color: Colors.pink,
        fontFamily: Fonts.regular,
        fontSize: 30,
    },
    exerciseName: {
        fontSize: 18,
        fontFamily: Fonts.regular,
        color: Colors.white,
        textAlign: 'center',
    },
});

export default NewExerciseBar;
