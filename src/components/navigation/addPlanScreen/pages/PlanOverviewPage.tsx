import {FlatList, Text, TouchableOpacity, View} from 'react-native';
import {useTranslation} from 'react-i18next';
import CustomInput from '../../../common/customInput/CustomInput';
import NewExerciseBar from '../elements/NewExerciseBar';
import PlanOverviewFooter from '../elements/PlanOverviewFooter';
import React, {useState} from 'react';
import {usePlanForm} from '../../../../context/PlanFormContext';
import CustomWeekPicker from '../../homeScreen/elements/CustomWeekPicker/CustomWeekPicker';
import {useWeekDays} from '../../../../hooks/useWeekDays';
import {useAppSelector} from '../../../../store';
import CustomIcon from '../../../common/customIcon/CustomIcon';
import {IconFontEnum} from '../../../../constants/interfaces';
import {style} from '../Style';
import EmptyExercises from '../elements/EmptyExercises';
import CustomButton from '../../../common/cuctomBtn/CustomButton';
import {Colors} from '../../../../constants/Colors';

const PlanOverviewPage = ({validationBottomSheetRef, setDayToReassign}) => {
    const {trainingPlans} = useAppSelector(state => state?.trainingPlans);
    const {t} = useTranslation();
    const {planName, setPlanName, exercises, goToEditor, onSavePlan, daysOfWeek, setDaysOfWeek, initialPlanUuid, removeExerciseByIndex} =
        usePlanForm();
    const [isEditMode, setEditMode] = useState(false);
    const {weekDays} = useWeekDays();
    const hasExercises = exercises.length > 0;

    const occupiedDays = trainingPlans.filter(plan => plan.uuid !== initialPlanUuid).flatMap(plan => plan.daysOfWeek);

    const handleSelectDay = (day: number) => {
        if (daysOfWeek.includes(day)) {
            setDaysOfWeek(prev => prev.filter(item => item !== day));
            return;
        }
        if (occupiedDays.includes(day)) {
            setDayToReassign(day);
            validationBottomSheetRef.current?.expand();
            return;
        }
        setDaysOfWeek(prev => [...prev, day]);
    };

    const header = (
        <View style={style.header}>
            <Text style={style.title}>{t(initialPlanUuid ? 'planEdition' : 'newPlan')}</Text>
            <View style={style.field}>
                <Text style={style.label}>{t('planName')}</Text>
                <CustomInput
                    value={planName}
                    onChangeText={setPlanName}
                    placeholder={t('planNamePlaceholder')}
                    containerStyle={style.nameInput}
                />
            </View>
            <View style={style.field}>
                <Text style={style.label}>{t('weekDay')}</Text>
                <CustomWeekPicker weekDays={weekDays} selectedDays={daysOfWeek} onSelectDay={handleSelectDay} occupiedDays={occupiedDays} />
                {occupiedDays.length > 0 && <Text style={style.hint}>{t('occupiedDaysHint')}</Text>}
            </View>
            <View style={style.exercisesHeaderBar}>
                <Text style={style.label}>{t('exercisesLabel')}</Text>
                {hasExercises && (
                    <TouchableOpacity
                        style={style.editBtn}
                        onPress={() => setEditMode(p => !p)}
                        accessibilityRole="button"
                        accessibilityLabel={t('removeExercises')}
                        accessibilityState={{selected: isEditMode}}>
                        <CustomIcon
                            name={isEditMode ? 'checkmark' : 'pencil-outline'}
                            font={isEditMode ? IconFontEnum.Ionicons : IconFontEnum.MaterialCommunityIcons}
                            size={26}
                            color={Colors.lightPink}
                        />
                    </TouchableOpacity>
                )}
            </View>
        </View>
    );

    return (
        <View style={style.page}>
            <FlatList
                data={exercises}
                keyExtractor={(_, index) => index.toString()}
                renderItem={({item, index}) => (
                    <NewExerciseBar
                        index={index + 1}
                        exercise={item}
                        onPress={() => goToEditor(item)}
                        isEditMode={isEditMode}
                        onDelete={() => removeExerciseByIndex(item)}
                    />
                )}
                ListHeaderComponent={header}
                ListEmptyComponent={<EmptyExercises onAddExercise={() => goToEditor(null)} />}
                ListFooterComponent={
                    hasExercises ? <CustomButton onPress={() => goToEditor(null)} text={t('addExercise')} type="secondary-add" /> : null
                }
                contentContainerStyle={style.listContent}
                keyboardShouldPersistTaps="handled"
                showsVerticalScrollIndicator={false}
            />
            <PlanOverviewFooter onSavePlan={onSavePlan} isSaveDisabled={!hasExercises} />
        </View>
    );
};

export default PlanOverviewPage;
