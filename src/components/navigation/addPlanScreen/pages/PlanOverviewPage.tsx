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
import ActionCard from '../../homeScreen/elements/HomeEmptyListComponent/elements/ActionCard';
import {Colors} from '../../../../constants/Colors';

const PlanOverviewPage = ({validationBottomSheetRef, setDayToReassign}) => {
    const {trainingPlans, loading} = useAppSelector(state => state?.trainingPlans);
    const {t} = useTranslation();
    const {planName, setPlanName, exercises, goToEditor, onSavePlan, daysOfWeek, setDaysOfWeek, initialPlanUuid, removeExerciseByIndex} =
        usePlanForm();
    const [isPlanLoading, setPlanLoading] = useState(false);
    const [isEditMode, setEditMode] = useState(false);
    const {weekDays} = useWeekDays();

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

    const handleSavePlan = async () => {
        setPlanLoading(true);
        onSavePlan();
    };

    const EmptyComponent = () => (
        <ActionCard
            title={'Dodaj ćwiczenie'}
            subtitle={'Wystartuj i kliknij żeby dodać swoje pierwsze ćwiczenie'}
            onPress={() => goToEditor(null)}
            renderIcon={() => <CustomIcon name={'plus'} font={IconFontEnum.Entypo} color={Colors.white} size={40} />}
        />
    );

    return (
        <View
            style={{
                flex: 1,
                paddingHorizontal: 20,
            }}>
            <CustomInput
                value={planName}
                onChangeText={setPlanName}
                placeholder={t('planName')}
                containerStyle={{
                    marginBottom: 20,
                }}
            />
            <CustomWeekPicker weekDays={weekDays} selectedDays={daysOfWeek} onSelectDay={handleSelectDay} occupiedDays={occupiedDays} />
            <View style={style.exercisesHeaderBar}>
                <Text style={style.exercisesHeaderText}>{'Ćwiczenia'}</Text>
                {exercises.length > 0 && (
                    <TouchableOpacity style={style.editPill} onPress={() => setEditMode(p => !p)}>
                        {isEditMode ? (
                            <CustomIcon name={'checkmark'} font={IconFontEnum.Ionicons} size={34} />
                        ) : (
                            <CustomIcon name={'pencil-outline'} font={IconFontEnum.MaterialCommunityIcons} size={34} />
                        )}
                    </TouchableOpacity>
                )}
            </View>
            <FlatList
                data={exercises}
                keyExtractor={(_, index) => index.toString()}
                renderItem={({item, index}) => (
                    <NewExerciseBar
                        index={index + 1}
                        exerciseName={item.name}
                        onPress={() => goToEditor(item)}
                        isEditMode={isEditMode}
                        onDelete={() => removeExerciseByIndex(item)}
                    />
                )}
                ListEmptyComponent={EmptyComponent}
                showsVerticalScrollIndicator={false}
                ListHeaderComponent={<View style={{height: 5}} />}
                ListFooterComponent={
                    exercises?.length > 0 && (
                        <PlanOverviewFooter
                            onAddExercise={() => goToEditor(null)}
                            onSavePlan={handleSavePlan}
                            isPlanLoading={isPlanLoading}
                        />
                    )
                }
            />
        </View>
    );
};

export default PlanOverviewPage;
