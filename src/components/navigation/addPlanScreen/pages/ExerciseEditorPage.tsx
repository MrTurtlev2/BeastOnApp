import {useRef} from 'react';
import {FlatList, Text, View} from 'react-native';
import {useTranslation} from 'react-i18next';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {KeyboardAwareScrollView} from 'react-native-keyboard-controller';
import Animated, {LinearTransition, SlideInRight, SlideOutRight} from 'react-native-reanimated';
import {Toast} from 'toastify-react-native';
import CustomInput from '../../../common/customInput/CustomInput';
import CustomButton from '../../../common/cuctomBtn/CustomButton';
import SetEditorRow from '../elements/SetEditorRow';
import {ExerciseSetUI, usePlanForm} from '../../../../context/PlanFormContext';
import {style} from '../Style';

const isNumber = (value: string) => value.trim() !== '' && !Number.isNaN(Number(value));

const ExerciseEditorPage = () => {
    const {t} = useTranslation();
    const insets = useSafeAreaInsets();
    const flatListRef = useRef<FlatList>(null);
    const {exerciseName, sets, setExerciseName, addSet, removeSet, updateSet, saveExercise} = usePlanForm();

    const handleAddSet = () => {
        addSet();
        setTimeout(() => flatListRef.current?.scrollToEnd({animated: true}), 100);
    };

    const handleSave = () => {
        const isExerciseNameValid = exerciseName.trim() !== '';
        const isSetsValid = sets.every(set => isNumber(set.weight) && isNumber(set.repetitions));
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

    const renderSet = ({item, index}: {item: ExerciseSetUI; index: number}) => (
        <Animated.View entering={SlideInRight.duration(200)} exiting={SlideOutRight.duration(200)} layout={LinearTransition.duration(200)}>
            <SetEditorRow
                index={index + 1}
                weight={item.weight}
                repetitions={item.repetitions}
                onChange={(field, value) => updateSet(item.uiId, field, value)}
                onDelete={() => removeSet(item.uiId)}
            />
        </Animated.View>
    );

    const header = (
        <View style={style.header}>
            <Text style={style.title}>{t('exerciseTitle')}</Text>
            <View style={style.field}>
                <Text style={style.label}>{t('exerciseName')}</Text>
                <CustomInput
                    value={exerciseName}
                    onChangeText={setExerciseName}
                    placeholder={t('exerciseNamePlaceholder')}
                    containerStyle={style.nameInput}
                />
            </View>
            {sets.length > 0 && (
                <View style={style.setsHeader}>
                    <Text style={style.setsHeaderText}>{t('weightLabel')}</Text>
                    <Text style={style.setsHeaderText}>{t('repetitionsLabel')}</Text>
                </View>
            )}
        </View>
    );

    return (
        <View style={style.page}>
            <Animated.FlatList
                ref={flatListRef}
                data={sets}
                keyExtractor={item => item?.uiId}
                renderItem={renderSet}
                itemLayoutAnimation={LinearTransition.duration(300)}
                contentContainerStyle={style.listContent}
                keyboardShouldPersistTaps="handled"
                showsVerticalScrollIndicator={false}
                ListHeaderComponent={header}
                ListFooterComponent={<CustomButton onPress={handleAddSet} text={t('addSet')} type="secondary-add" />}
                renderScrollComponent={props => <KeyboardAwareScrollView {...props} />}
            />
            <View style={[style.footer, {paddingBottom: insets.bottom + 18}]}>
                <CustomButton onPress={handleSave} text={t('saveExercise')} disabled={!sets.length} />
            </View>
        </View>
    );
};

export default ExerciseEditorPage;
