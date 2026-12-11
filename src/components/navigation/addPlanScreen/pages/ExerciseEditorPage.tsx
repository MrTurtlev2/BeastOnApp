import {useRef} from 'react';
import {FlatList, StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import {useTranslation} from 'react-i18next';
import CustomInput from '../../../common/customInput/CustomInput';
import CircleBtn from '../../../common/CircleBtn/CircleBtn';
import {Colors} from '../../../../constants/Colors';
import {Toast} from 'toastify-react-native';
import Animated, {LinearTransition, SlideInRight, SlideOutRight} from 'react-native-reanimated';
import {ExerciseSetUI, usePlanForm} from '../../../../context/PlanFormContext';
import CustomButton from '../../../common/cuctomBtn/CustomButton';
import CustomIcon from '../../../common/customIcon/CustomIcon';
import {IconFontEnum} from '../../../../constants/interfaces';
import {Fonts} from '../../../../constants/Fonts';
import {KeyboardAwareScrollView} from 'react-native-keyboard-controller';

const ExerciseEditorPage = () => {
    const {t} = useTranslation();
    const flatListRef = useRef<FlatList>(null);
    const {exerciseName, sets, setExerciseName, addSet, removeSet, updateSet, saveExercise, cancelExercise} = usePlanForm();

    const handleAddSet = () => {
        addSet();
        if (sets.length <= 1) return;
        setTimeout(() => {
            flatListRef.current?.scrollToIndex({
                index: sets.length - 1,
                animated: true,
            });
        }, 100);
    };

    const handleSave = () => {
        const isExerciseNameValid = exerciseName.trim() !== '';
        const isSetsValid = sets.every(set => set.weight !== '' && set.repetitions !== '');
        if (!isSetsValid || !isExerciseNameValid) {
            Toast.show({
                type: 'error',
                text1: !isSetsValid ? t('emptySeries') : t('emptyExerciseName'),
                useModal: false,
            });
            return;
        }
        saveExercise();
    };

    const renderSet = ({item}: {item: ExerciseSetUI}) => (
        <Animated.View
            entering={SlideInRight.duration(200)}
            exiting={SlideOutRight.duration(200)}
            layout={LinearTransition.duration(200)}
            // layout={LinearTransition.springify()}
            style={style.renderSetMain}>
            <View style={[style.inputPillWrapper, {marginRight: 20}]}>
                <Text style={style.inputPillText}>Ciężar (kg)</Text>
                <CustomInput
                    value={item.weight}
                    onChangeText={text => updateSet(item.uiId, 'weight', text)}
                    placeholder={'0'}
                    keyboardType="numeric"
                    size="small"
                />
            </View>

            <View style={style.inputPillWrapper}>
                <Text style={style.inputPillText}>Powtórzenia</Text>
                <CustomInput
                    value={item.repetitions}
                    onChangeText={text => updateSet(item.uiId, 'repetitions', text)}
                    placeholder={'0'}
                    keyboardType="numeric"
                    size="small"
                />
            </View>
            <TouchableOpacity style={style.editorDeleteBtn} onPress={() => removeSet(item.uiId)}>
                <CustomIcon name="trash-2" size={30} font={IconFontEnum.Feather} />
            </TouchableOpacity>
        </Animated.View>
    );

    const ListFooterComponent = () => (
        <Animated.View layout={LinearTransition.duration(200)}>
            <CustomButton onPress={handleAddSet} text={'Dodaj serię'} type={'secondary-add'} />
        </Animated.View>
    );

    const ListHeaderComponent = () => (
        <CustomInput
            value={exerciseName}
            onChangeText={setExerciseName}
            placeholder={t('exerciseName')}
            containerStyle={style.headerInput}
        />
    );

    return (
        <View style={{flex: 1}}>
            <Animated.FlatList
                ref={flatListRef}
                data={sets}
                keyExtractor={item => item?.uiId}
                renderItem={renderSet}
                itemLayoutAnimation={LinearTransition.duration(300)}
                contentContainerStyle={style.flatListContainer}
                showsVerticalScrollIndicator={false}
                ListHeaderComponent={ListHeaderComponent}
                ListFooterComponent={ListFooterComponent}
                renderScrollComponent={props => <KeyboardAwareScrollView {...props} />}
            />
            <View style={style.editorButtons}>
                <CircleBtn onPress={cancelExercise} text="X" textColor={Colors.pink} bgColor={'#252626'} />
                <CircleBtn onPress={handleSave} text="OK" />
            </View>
        </View>
    );
};

export default ExerciseEditorPage;

const style = StyleSheet.create({
    headerInput: {
        marginBottom: 30,
    },
    renderSetMain: {
        flexDirection: 'row',
        marginBottom: 20,
        alignItems: 'center',
        marginRight: 15,
        borderColor: '#5D5D5D25',
        borderWidth: 2,
        backgroundColor: Colors.bgGrey,
        borderRadius: 10,
        paddingLeft: 20,
        paddingRight: 10,
        paddingVertical: 10,
    },
    inputPillWrapper: {
        flex: 1,
        alignItems: 'center',
    },
    inputPillText: {
        fontSize: 15,
        color: Colors.dirtyWhite,
        fontFamily: Fonts.light,
    },
    editorButtons: {
        paddingHorizontal: 40,
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingBottom: 30,
    },
    flatListContainer: {
        paddingHorizontal: 20,
        paddingBottom: 20,
    },
    editorDeleteBtn: {
        width: 60,
        alignItems: 'flex-end',
    },
});
