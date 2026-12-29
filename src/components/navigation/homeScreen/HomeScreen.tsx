import {FlatList, Text, View} from 'react-native';
import Layout from '../../common/layout/Layout';
import CustomWeekPicker from './elements/CustomWeekPicker/CustomWeekPicker';
import {useAppDispatch, useAppSelector} from '../../../store';
import ExerciseBar from './elements/ExerciseBar/ExerciseBar';
import {useCallback, useMemo, useRef, useState} from 'react';
import HomeEmptyListComponent from './elements/HomeEmptyListComponent/HomeEmptyListComponent';
import BottomSheet from '@gorhom/bottom-sheet';
import TrainingSelectBottomSheet from './elements/TrainingSelectBottomSheet/TrainingSelectBottomSheet';
import SyncDebugModal from '../../debug/syncDebugModal/SyncDebugModal';
import {assignTrainingPlanToAnotherDay, removeTrainingPlan, unassignPlanForDay} from '../../../store/trainingPlansSlice';
import {addToOutbox} from '../../../store/outboxSlice';
import {triggerSync} from '../../../store/syncEngine';
import {useAppNavigation} from '../../../constants/NavigationInterface';
import {useWeekDays} from '../../../hooks/useWeekDays';
import CustomBottomSheet from '../../common/bottomSheet/CustomBottomSheet';
import ActionsOnPlanBottomSheet from './elements/ActionsOnPlanBottomSheet/ActionsOnPlanBottomSheet';
import CircleBtn from '../../common/CircleBtn/CircleBtn';
import KebabMenuSvg from '../../../assets/images/svg/common/KebabMenuSvg';
import {style} from './Style';
import {isToday} from 'date-fns';
import {isTrainingDone, startTraining} from '../../../store/currentTrainingSlice';
import Animated, {ZoomIn, ZoomOut} from 'react-native-reanimated';
import {getSlideEntering, SlideDirection} from '../../../helpers/animations';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {usePlural} from '../../../hooks/usePlural';

export default function HomeScreen() {
    const navigation = useAppNavigation<'HomeMain'>();
    const trainingPlans = useAppSelector(state => state?.trainingPlans.trainingPlans);
    const trainingSession = useAppSelector(state => state.currentTraining.session);
    const dispatch = useAppDispatch();
    const insets = useSafeAreaInsets();
    const plural = usePlural();
    const bottomSheetRef = useRef<BottomSheet>(null);
    const onPlanActionsRef = useRef<BottomSheet>(null);
    const {weekDays} = useWeekDays();

    const [selectedDay, setSelectedDay] = useState<number>(() => {
        const todayIndex = weekDays.findIndex(day => isToday(day.date));
        return todayIndex === -1 ? 1 : todayIndex + 1;
    });

    const [slideDirection, setSlideDirection] = useState<SlideDirection>('right');
    const selectedDays = useMemo(() => [selectedDay], [selectedDay]);

    const onSelectDay = useCallback(
        (day: number) => {
            if (day === selectedDay) return;
            setSlideDirection(day > selectedDay ? 'right' : 'left');
            setSelectedDay(day);
        },
        [selectedDay],
    );

    const planForToday = useMemo(() => {
        return trainingPlans.find(item => item.daysOfWeek.includes(selectedDay));
    }, [selectedDay, trainingPlans]);

    const plannedDays = useMemo(() => trainingPlans.flatMap(plan => plan.daysOfWeek), [trainingPlans]);
    const selectedWeekDay = weekDays[selectedDay - 1];

    const canContinueTraining =
        !!trainingSession &&
        trainingSession.planUuid === planForToday?.uuid &&
        isToday(trainingSession.startedAt) &&
        !isTrainingDone(trainingSession) &&
        trainingSession.exercises.length === planForToday.exercises.length &&
        trainingSession.exercises.every((exercise, index) => exercise.uuid === planForToday.exercises[index].uuid);

    const navigateToExercise = (currentExerciseIndex: number) => {
        dispatch(
            startTraining({
                planUuid: planForToday.uuid,
                planName: planForToday.name,
                exercises: planForToday.exercises,
                currentExerciseIndex,
                completedSets: canContinueTraining ? trainingSession.completedSets : undefined,
                startedAt: canContinueTraining ? trainingSession.startedAt : Date.now(),
            }),
        );
        navigation.push('ExerciseScreen');
    };

    const onCreatePlan = useCallback(() => {
        bottomSheetRef.current?.close();
        navigation.navigate('AddPlanScreen', {selectedDay: selectedDay});
    }, [selectedDay]);

    const onEditPlan = useCallback(() => {
        onPlanActionsRef.current.close();
        navigation.navigate('AddPlanScreen', {selectedDay: selectedDay, existingPlan: planForToday});
    }, [planForToday]);

    const onRemovePlan = () => {
        dispatch(removeTrainingPlan(planForToday.uuid));
        dispatch(
            addToOutbox({
                url: `/api/training-plans/remove-plan/${planForToday.uuid}`,
                method: 'DELETE',
            }),
        );
        triggerSync();
        onPlanActionsRef.current.close();
    };

    const assignPlanToThisDay = (uuid: string) => {
        dispatch(assignTrainingPlanToAnotherDay({uuid, dayToAssign: selectedDay}));
        dispatch(
            addToOutbox({
                url: `/api/training-plans/assign-plan-to-day`,
                method: 'POST',
                body: {uuid, day: selectedDay},
            }),
        );
        triggerSync();
        bottomSheetRef.current?.close();
    };

    const unassignPlanForToday = () => {
        onPlanActionsRef.current.close();
        dispatch(unassignPlanForDay({uuid: planForToday.uuid, dayToAssign: selectedDay}));
        dispatch(
            addToOutbox({
                url: `/api/training-plans/unassign-plan-for-day`,
                method: 'POST',
                body: {uuid: planForToday.uuid, day: selectedDay},
            }),
        );
        triggerSync();
    };

    const openSelectTrainingPanel = useCallback(() => {
        bottomSheetRef.current?.expand();
    }, []);

    return (
        <Layout hasBurger>
            <SyncDebugModal />
            <View style={[style.header, {paddingTop: insets.top + 16}]}>
                <View style={style.titleWrapper}>
                    {planForToday && (
                        <Animated.View key={selectedDay} entering={getSlideEntering(slideDirection)}>
                            <Text style={style.planName} numberOfLines={1}>
                                {planForToday.name}
                            </Text>
                            <Text style={style.planInfo}>
                                <Text style={style.dayName}>{selectedWeekDay.dayName}</Text>
                                {` · ${plural('exercises', planForToday.exercises.length)}`}
                            </Text>
                        </Animated.View>
                    )}
                </View>
                <CustomWeekPicker weekDays={weekDays} selectedDays={selectedDays} onSelectDay={onSelectDay} plannedDays={plannedDays} />
            </View>
            <FlatList
                key={selectedDay}
                data={planForToday?.exercises ?? []}
                keyExtractor={item => item.uuid}
                renderItem={({item, index}) => (
                    <Animated.View entering={getSlideEntering(slideDirection, index)}>
                        <ExerciseBar exercise={item} index={index + 1} onPress={() => navigateToExercise(index)} />
                    </Animated.View>
                )}
                ListEmptyComponent={
                    <HomeEmptyListComponent
                        hasNoPlansAtAll={!trainingPlans?.length}
                        isToday={isToday(selectedWeekDay.date)}
                        slideDirection={slideDirection}
                        onCreatePlan={onCreatePlan}
                        onAssignPlan={openSelectTrainingPanel}
                    />
                }
                contentContainerStyle={[style.listContent, {paddingBottom: insets.bottom + (planForToday ? 112 : 24)}]}
                showsVerticalScrollIndicator={false}
            />
            {planForToday && (
                <Animated.View
                    entering={ZoomIn.duration(180)}
                    exiting={ZoomOut.duration(120)}
                    style={[style.moreOptionsBtn, {bottom: insets.bottom + 24}]}>
                    <CircleBtn onPress={() => onPlanActionsRef.current.expand()} size={64} icon={<KebabMenuSvg width={7} height={25} />} />
                </Animated.View>
            )}
            <CustomBottomSheet ref={bottomSheetRef} snapPoints={['70%']}>
                <TrainingSelectBottomSheet
                    key={selectedDay}
                    trainings={trainingPlans}
                    dayAccusative={selectedWeekDay.dayAccusative}
                    onSelectTraining={assignPlanToThisDay}
                    onCreatePlan={onCreatePlan}
                />
            </CustomBottomSheet>

            <CustomBottomSheet ref={onPlanActionsRef}>
                <ActionsOnPlanBottomSheet onEdit={onEditPlan} onConfirmRemove={onRemovePlan} onUnassignPlan={unassignPlanForToday} />
            </CustomBottomSheet>
        </Layout>
    );
}
