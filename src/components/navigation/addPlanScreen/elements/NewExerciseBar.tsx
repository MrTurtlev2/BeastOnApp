import {Pressable, StyleSheet, Text, TouchableOpacity} from 'react-native';
import {Colors} from '../../../../constants/Colors';
import {Fonts} from '../../../../constants/Fonts';
import CustomIcon from '../../../common/customIcon/CustomIcon';
import {IconFontEnum} from '../../../../constants/interfaces';

interface ExerciseBar {
    exerciseName: string;
    onPress: () => void;
    index?: number;
    isEditMode: boolean;
    onDelete: () => void;
}

const NewExerciseBar = ({index, exerciseName, onPress, isEditMode, onDelete}: ExerciseBar) => {
    return (
        <Pressable onPress={onPress} style={style.main}>
            {index && <Text style={style.indexIndicator}>{index}</Text>}
            <Text numberOfLines={2} style={style.exerciseName}>
                {exerciseName}
            </Text>
            {isEditMode ? (
                <TouchableOpacity onPress={onDelete}>
                    <CustomIcon name="trash-2" size={30} font={IconFontEnum.Feather} />
                </TouchableOpacity>
            ) : (
                <CustomIcon name="chevron-right" size={40} color={'#4A4A4A'} font={IconFontEnum.Entypo} />
            )}
        </Pressable>
    );
};

const style = StyleSheet.create({
    main: {
        borderRadius: 10,
        backgroundColor: '#1C1C1C',
        paddingVertical: 16,
        paddingLeft: 20,
        paddingRight: 10,
        marginBottom: 30,
        overflow: 'hidden',
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        borderColor: '#5D5D5D25',
        borderWidth: 2,
    },
    indexIndicator: {
        color: Colors.pink,
        fontFamily: Fonts.regular,
        fontSize: 40,
    },
    exerciseName: {
        fontSize: 18,
        fontFamily: Fonts.regular,
        color: Colors.white,
        flex: 1,
        marginLeft: 30,
    },
});

export default NewExerciseBar;
