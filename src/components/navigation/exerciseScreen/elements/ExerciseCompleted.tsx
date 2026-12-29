import {ScrollView, Text, View} from 'react-native';
import {useTranslation} from 'react-i18next';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import CustomButton from '../../../common/cuctomBtn/CustomButton';
import LiquidProgress from './LiquidProgress';
import TrainingStats, {getTotalWeight} from './TrainingStats';
import BreakTimerCard from './BreakTimerCard';
import {useAppDispatch} from '../../../../store';
import {
    CurrentTrainingSession,
    getDoneExercisesCount,
    getNextExerciseIndex,
    setCurrentExerciseIndex,
} from '../../../../store/currentTrainingSlice';
import {usePluralNoun} from '../../../../hooks/usePlural';
import {style} from '../Style';

const ExerciseCompleted = ({session}: {session: CurrentTrainingSession}) => {
    const {t} = useTranslation();
    const pluralNoun = usePluralNoun();
    const insets = useSafeAreaInsets();
    const dispatch = useAppDispatch();

    const {exercises, currentExerciseIndex, currentBreak} = session;
    const {name, sets} = exercises[currentExerciseIndex];
    const doneCount = getDoneExercisesCount(session);
    const nextExerciseIndex = getNextExerciseIndex(session);
    const repetitions = sets.reduce((sum, set) => sum + set.repetitions, 0);

    return (
        <ScrollView
            contentContainerStyle={[style.content, {paddingTop: insets.top + 80, paddingBottom: insets.bottom + 18}]}
            showsVerticalScrollIndicator={false}>
            <View style={style.spacer} />
            <LiquidProgress percent={(doneCount / exercises.length) * 100} size={200} />
            <View>
                <Text style={[style.title, style.centeredTitle]}>{t('exerciseDone')}</Text>
                <Text style={style.subtitle}>
                    {name} · {t('exerciseProgress', {done: doneCount, total: exercises.length})}
                </Text>
            </View>
            <TrainingStats
                stats={[
                    {label: pluralNoun('sets', sets.length), value: sets.length},
                    {label: pluralNoun('repetitions', repetitions), value: repetitions},
                    {label: t('totalKg'), value: getTotalWeight(sets)},
                ]}
            />
            {currentBreak && <BreakTimerCard nextExerciseName={exercises[nextExerciseIndex].name} />}
            <CustomButton
                onPress={() => dispatch(setCurrentExerciseIndex(nextExerciseIndex))}
                text={t('nextExercise')}
                type="special-claw"
                style={style.bottomBtn}
            />
        </ScrollView>
    );
};

export default ExerciseCompleted;
