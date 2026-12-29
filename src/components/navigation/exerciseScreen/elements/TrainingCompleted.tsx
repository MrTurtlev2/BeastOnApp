import {useEffect} from 'react';
import {ScrollView, Text, View} from 'react-native';
import {useTranslation} from 'react-i18next';
import {isSameDay} from 'date-fns';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import CustomButton from '../../../common/cuctomBtn/CustomButton';
import LiquidProgress from './LiquidProgress';
import TrainingStats, {getTotalWeight} from './TrainingStats';
import {useAppNavigation} from '../../../../constants/NavigationInterface';
import {useAppDispatch} from '../../../../store';
import {clearCurrentTraining, CurrentTrainingSession} from '../../../../store/currentTrainingSlice';
import {usePluralNoun} from '../../../../hooks/usePlural';
import {useWeekDays} from '../../../../hooks/useWeekDays';
import {style} from '../Style';

const TrainingCompleted = ({session}: {session: CurrentTrainingSession}) => {
    const {t} = useTranslation();
    const pluralNoun = usePluralNoun();
    const insets = useSafeAreaInsets();
    const dispatch = useAppDispatch();
    const navigation = useAppNavigation<'ExerciseScreen'>();
    const {weekDays} = useWeekDays();

    const {exercises, planName, startedAt} = session;
    const sets = exercises.flatMap(exercise => exercise.sets);
    const dayName = weekDays.find(day => isSameDay(day.date, startedAt))?.dayName;

    // Sprzątamy przy odmontowaniu, więc działa też systemowe "wstecz", a ekran nie miga podczas animacji wyjścia
    useEffect(
        () => () => {
            dispatch(clearCurrentTraining());
        },
        [dispatch],
    );

    return (
        <ScrollView
            contentContainerStyle={[style.content, {paddingTop: insets.top + 80, paddingBottom: insets.bottom + 18}]}
            showsVerticalScrollIndicator={false}>
            <View style={style.spacer} />
            <LiquidProgress percent={100} size={200} />
            <View>
                <Text style={[style.title, style.centeredTitle]}>{t('trainingDone')}</Text>
                <Text style={style.subtitle}>
                    {t('planLabel', {name: planName, interpolation: {escapeValue: false}})}
                    {dayName && ` · ${dayName}`}
                </Text>
            </View>
            <TrainingStats
                stats={[
                    {label: pluralNoun('exercises', exercises.length), value: exercises.length},
                    {label: pluralNoun('sets', sets.length), value: sets.length},
                    {label: t('totalKg'), value: getTotalWeight(sets)},
                ]}
            />
            <CustomButton onPress={() => navigation.popToTop()} text={t('backToHome')} style={style.bottomBtn} />
        </ScrollView>
    );
};

export default TrainingCompleted;
