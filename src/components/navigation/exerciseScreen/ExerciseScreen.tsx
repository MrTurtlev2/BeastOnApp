import {useEffect} from 'react';
import {FlatList, StyleSheet, Text, View} from 'react-native';
import Layout from '../../common/layout/Layout';
import LiquidProgress from './elements/LiquidProgress';
import {Fonts} from '../../../constants/Fonts';
import {Colors} from '../../../constants/Colors';
import ClawTitle from '../../common/clawTitle/ClawTitle';
import {useAppNavigation} from '../../../constants/NavigationInterface';
import ExerciseSetRow from './elements/ExerciseSetRow';
import {useTranslation} from 'react-i18next';
import CustomButton from '../../common/cuctomBtn/CustomButton';
import {useAppDispatch, useAppSelector} from '../../../store';
import {clearCurrentTraining, setCurrentExerciseIndex, startTraining} from '../../../store/currentTrainingSlice';

const ExerciseScreen = ({route}: any) => {
    const params = route.params ?? {};
    const exercise = params.exercise;
    const fallbackExercises = params.exercises?.length ? params.exercises : exercise ? [exercise] : [];
    const dispatch = useAppDispatch();
    const trainingSession = useAppSelector(state => state.currentTraining.session);
    const exerciseList = trainingSession?.exercises ?? fallbackExercises;
    const currentExerciseIndex = trainingSession?.currentExerciseIndex ?? params.currentExerciseIndex ?? 0;
    const completedSets = trainingSession?.completedSets ?? params.completedSets ?? 0;
    const currentExercise = exerciseList[currentExerciseIndex] ?? exercise;
    const isLastExercise = currentExerciseIndex >= exerciseList.length - 1;

    const navigation = useAppNavigation<'BreakScreen'>();
    const {t} = useTranslation();
    const sets = currentExercise?.sets ?? [];
    const isComplete = sets.length > 0 && completedSets >= sets.length;
    const currentIdx = Math.min(completedSets, Math.max(sets.length - 1, 0));
    const progressPercent = sets.length ? (completedSets / sets.length) * 100 : 0;

    const startBreak = () => {
        if (isComplete || sets.length === 0) return;
        navigation.navigate('BreakScreen', {
            exercise: currentExercise,
            setIndex: completedSets,
            totalSets: sets.length,
            isLastSet: completedSets === sets.length - 1,
            exercises: exerciseList,
            currentExerciseIndex,
            planUuid: trainingSession?.planUuid ?? params.planUuid ?? null,
        });
    };

    const moveForward = () => {
        if (isLastExercise) {
            dispatch(clearCurrentTraining());
            navigation.goBack();
            return;
        }
        dispatch(setCurrentExerciseIndex(currentExerciseIndex + 1));
    };

    useEffect(() => {
        if (!trainingSession && exerciseList.length > 0) {
            dispatch(
                startTraining({
                    planUuid: params.planUuid,
                    exercises: exerciseList,
                    currentExerciseIndex,
                    completedSets,
                    startedAt: Date.now(),
                }),
            );
        }
    }, [trainingSession, exerciseList, currentExerciseIndex, completedSets, dispatch, params.planUuid]);

    return (
        <Layout hasBackArrow bgImageType="right-center" customStyle={{flex: 1, paddingTop: 80}}>
            <View style={styles.container}>
                <LiquidProgress percent={progressPercent} size={160} />
                <ClawTitle text={currentExercise?.exerciseName} style={{marginTop: 20}} />

                {isComplete ? (
                    <View style={styles.completion}>
                        <Text style={styles.completionTitle}>{t('exerciseCompleteTitle')}</Text>
                        <Text style={styles.completionDescription}>{t('exerciseCompleteDesc')}</Text>
                        <CustomButton
                            onPress={moveForward}
                            text={isLastExercise ? t('finishWorkout') : t('nextExercise')}
                            type={'primary'}
                            style={{position: 'absolute', bottom: 40}}
                        />
                    </View>
                ) : (
                    <>
                        <FlatList
                            showsVerticalScrollIndicator={false}
                            data={sets}
                            keyExtractor={(_, i) => i.toString()}
                            contentContainerStyle={styles.listPadding}
                            renderItem={({item, index}) => (
                                <ExerciseSetRow
                                    set={item}
                                    index={index}
                                    isActive={index === currentIdx}
                                    isCompleted={index < completedSets}
                                />
                            )}
                        />
                        <CustomButton
                            onPress={startBreak}
                            type={'special-timer'}
                            text={t('break')}
                            style={{position: 'absolute', bottom: 40}}
                        />
                    </>
                )}
            </View>
        </Layout>
    );
};

const styles = StyleSheet.create({
    container: {
        marginHorizontal: 20,
        flex: 1,
    },
    listPadding: {
        paddingTop: 30,
        paddingBottom: 150,
    },
    exerciseName: {
        fontFamily: Fonts.light,
        fontSize: 23,
        color: Colors.white,
    },
    completion: {flex: 1, alignItems: 'center', justifyContent: 'center'},
    completionTitle: {fontFamily: Fonts.Marker, fontSize: 27, color: Colors.white, textAlign: 'center'},
    completionDescription: {
        fontFamily: Fonts.regular,
        fontSize: 16,
        color: Colors.white,
        opacity: 0.75,
        textAlign: 'center',
        marginTop: 12,
    },
    finishButton: {
        backgroundColor: Colors.pink,
        borderRadius: 24,
        paddingVertical: 13,
        marginTop: 28,
    },
    finishButtonText: {fontFamily: Fonts.Marker, fontSize: 17, color: Colors.white},
});

export default ExerciseScreen;
