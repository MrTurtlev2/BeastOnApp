import {useState} from 'react';
import {ScrollView, Text, View} from 'react-native';
import {useTranslation} from 'react-i18next';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import CustomButton from '../../../common/cuctomBtn/CustomButton';
import EnergyBlocks from '../../registerScreen/components/elements/EnergyBlock';
import SetValueStepper from './SetValueStepper';
import {useAppNavigation} from '../../../../constants/NavigationInterface';
import {IExerciseSet} from '../../../../constants/interfaces';
import {useAppDispatch, useAppSelector} from '../../../../store';
import {completeSet, CurrentTrainingSession, getDoneExercisesCount, startBreak} from '../../../../store/currentTrainingSlice';
import {updateTrainingPlan} from '../../../../store/trainingPlansSlice';
import {addToOutbox} from '../../../../store/outboxSlice';
import {triggerSync} from '../../../../store/syncEngine';
import {BREAK_DURATION} from '../../../../hooks/useBreakTimer';
import {usePluralNoun} from '../../../../hooks/usePlural';
import {style} from '../Style';

const WEIGHT_STEP = 2.5;

const CurrentSet = ({session}: {session: CurrentTrainingSession}) => {
    const {t} = useTranslation();
    const pluralNoun = usePluralNoun();
    const insets = useSafeAreaInsets();
    const dispatch = useAppDispatch();
    const navigation = useAppNavigation<'ExerciseScreen'>();
    const plan = useAppSelector(state => state.trainingPlans.trainingPlans.find(item => item.uuid === session.planUuid));

    const {currentExerciseIndex, exercises} = session;
    const exercise = exercises[currentExerciseIndex];
    const setIndex = session.completedSets[currentExerciseIndex];
    const plannedSet = exercise.sets[setIndex];
    const isLastSet = setIndex === exercise.sets.length - 1;

    const [weight, setWeight] = useState(plannedSet.weight);
    const [repetitions, setRepetitions] = useState(plannedSet.repetitions);

    const saveSetInPlan = (doneSet: IExerciseSet) => {
        if (!plan) return;
        const updatedPlan = {
            ...plan,
            lastModified: Date.now(),
            exercises: plan.exercises.map((item, index) =>
                index === currentExerciseIndex ? {...item, sets: item.sets.map((set, i) => (i === setIndex ? doneSet : set))} : item,
            ),
        };
        dispatch(updateTrainingPlan({...updatedPlan, synced: false}));
        dispatch(addToOutbox({url: `/api/training-plans/update-plan/${plan.uuid}`, method: 'PUT', body: updatedPlan}));
        triggerSync();
    };

    const onCompleteSet = () => {
        const doneSet = {...plannedSet, weight, repetitions};
        if (weight !== plannedSet.weight || repetitions !== plannedSet.repetitions) saveSetInPlan(doneSet);

        dispatch(completeSet(doneSet));
        const isTrainingFinished = isLastSet && getDoneExercisesCount(session) === exercises.length - 1;
        if (isTrainingFinished) return;

        dispatch(startBreak(BREAK_DURATION));
        if (!isLastSet) navigation.navigate('BreakScreen');
    };

    return (
        <>
            <ScrollView
                contentContainerStyle={[style.content, {paddingTop: insets.top + 16, paddingBottom: 16}]}
                showsVerticalScrollIndicator={false}>
                <Text style={style.planName} numberOfLines={1}>
                    {t('planLabel', {name: session.planName, interpolation: {escapeValue: false}})}
                </Text>
                <Text style={style.title}>{exercise.name}</Text>
                <EnergyBlocks total={exercise.sets.length} activeCount={setIndex + 1} />
                <Text style={style.setProgress}>
                    {t('setProgress', {current: setIndex + 1, total: exercise.sets.length})}
                    {isLastSet && ` · ${t('lastSet')}`}
                </Text>
                <SetValueStepper label="kg" value={weight} step={WEIGHT_STEP} min={0} onChange={setWeight} />
                <SetValueStepper
                    label={pluralNoun('repetitions', repetitions)}
                    value={repetitions}
                    step={1}
                    min={1}
                    onChange={setRepetitions}
                />
            </ScrollView>
            <View style={{paddingHorizontal: 20, paddingBottom: insets.bottom + 18}}>
                <CustomButton
                    onPress={onCompleteSet}
                    text={t(isLastSet ? 'completeSet' : 'completeSetAndRest')}
                    type={isLastSet ? 'primary' : 'special-timer'}
                />
            </View>
        </>
    );
};

export default CurrentSet;
