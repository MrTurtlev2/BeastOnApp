import {createContext, Dispatch, PropsWithChildren, RefObject, SetStateAction, useContext, useMemo, useState} from 'react';
import PagerView from 'react-native-pager-view';
import {nanoid} from 'nanoid/non-secure';
import {IExercise, ITrainingPlan} from '../constants/interfaces';
import {addTrainingPlan, updateTrainingPlan} from '../store/trainingPlansSlice';
import {addToOutbox} from '../store/outboxSlice';
import {triggerSync} from '../store/syncEngine';
import {navigationRef} from '../components/navigation/RootNavigation';
import store from '../store';
import i18n from '../language/i18n';
import {Toast} from 'toastify-react-native';

export type ExerciseSetUI = {
    uiId: string;
    weight: string;
    repetitions: string;
};

export type InitialPlan = {
    uuid?: string;
    lastModified?: number;
    name: string;
    daysOfWeek: number[];
    exercises: IExercise[];
};

type PlanFormContextType = {
    initialPlanUuid?: string;
    lastModified?: number;
    planName: string;
    exercises: IExercise[];
    currentExercise: IExercise | null;
    exerciseName: string;
    sets: ExerciseSetUI[];
    setPlanName: (name: string) => void;
    goToOverview: () => void;
    goToEditor: (exercise?: IExercise) => void;
    setExerciseName: (name: string) => void;
    addSet: () => void;
    removeSet: (uiId: string) => void;
    updateSet: (uiId: string, field: 'weight' | 'repetitions', value: string) => void;
    saveExercise: () => IExercise | null;
    cancelExercise: () => void;
    resetForm: () => void;
    onSavePlan: () => void;
    daysOfWeek: number[];
    setDaysOfWeek: Dispatch<SetStateAction<number[]>>;
    removeExerciseByIndex: (exercise: IExercise) => void;
};

type Props = PropsWithChildren<{
    pagerRef: RefObject<PagerView | null>;
    initialPlan?: InitialPlan;
    isUpdateMode?: boolean;
}>;

const PlanFormContext = createContext<PlanFormContextType | undefined>(undefined);

export const PlanFormProvider = ({children, pagerRef, initialPlan, isUpdateMode}: Props) => {
    const [planName, setPlanName] = useState(initialPlan?.name ?? '');
    const [daysOfWeek, setDaysOfWeek] = useState<number[]>(initialPlan?.daysOfWeek ?? []);
    const [exercises, setExercises] = useState<IExercise[]>(initialPlan?.exercises ?? []);
    const [currentExercise, setCurrentExercise] = useState<IExercise | null>(null);
    const [exerciseName, setExerciseName] = useState('');
    const [sets, setSets] = useState<ExerciseSetUI[]>([]);

    const goToPage = (index: number) => {
        pagerRef.current?.setPage(index);
    };

    const goToOverview = () => {
        setCurrentExercise(null);
        setExerciseName('');
        setSets([]);
        goToPage(0);
    };

    const goToEditor = (exercise?: IExercise) => {
        if (exercise) {
            setCurrentExercise(exercise);
            setExerciseName(exercise.name);
            setSets(
                exercise.sets.map(set => ({
                    uiId: nanoid(),
                    weight: String(set.weight),
                    repetitions: String(set.repetitions),
                })),
            );
        } else {
            setCurrentExercise(null);
            setExerciseName('');
            setSets([]);
        }
        goToPage(1);
    };

    const addSet = () => {
        setSets(prev => [
            ...prev,
            {
                uiId: nanoid(),
                weight: '',
                repetitions: '',
            },
        ]);
    };

    const removeSet = (uiId: string) => {
        setSets(prev => prev.filter(set => set.uiId !== uiId));
    };

    const updateSet = (uiId: string, field: 'weight' | 'repetitions', value: string) => {
        setSets(prev =>
            prev.map(set =>
                set.uiId === uiId
                    ? {
                          ...set,
                          [field]: value,
                      }
                    : set,
            ),
        );
    };

    const removeExerciseByIndex = (exerciseInstance: IExercise) => {
        setExercises(prev => prev.filter(item => item.name !== exerciseInstance.name));
    };

    const saveExercise = (): IExercise | null => {
        const exercise: IExercise = {
            name: exerciseName.trim(),
            sets: sets.map(set => ({
                weight: Number(set.weight),
                repetitions: Number(set.repetitions),
            })),
        };

        setExercises(prev => {
            if (currentExercise) {
                return prev.map(item => (item.name === currentExercise.name ? exercise : item));
            }
            return [...prev, exercise];
        });
        goToOverview();
        return exercise;
    };

    const cancelExercise = () => {
        goToOverview();
    };

    const resetForm = () => {
        setPlanName('');
        setDaysOfWeek([]);
        setExercises([]);
        setCurrentExercise(null);
        setExerciseName('');
        setSets([]);
        goToPage(0);
    };

    const planObject: ITrainingPlan = {
        uuid: nanoid(),
        name: planName.trim(),
        exercises,
        daysOfWeek,
        lastModified: Date.now(),
    };

    const onSavePlan = async () => {
        if (!planObject.name) {
            Toast.show({type: 'error', text1: i18n.t('emptyPlanName')});
            return;
        }
        if (isUpdateMode) {
            const updatedPlan = {...planObject, uuid: initialPlan.uuid};
            store.dispatch(updateTrainingPlan({...updatedPlan, synced: false}));
            store.dispatch(
                addToOutbox({
                    url: `/api/training-plans/update-plan/${updatedPlan.uuid}`,
                    method: 'PUT',
                    body: updatedPlan,
                }),
            );
        } else {
            store.dispatch(addTrainingPlan({...planObject, synced: false}));
            store.dispatch(
                addToOutbox({
                    url: '/api/training-plans/add-plan',
                    method: 'POST',
                    body: planObject,
                }),
            );
        }
        navigationRef.goBack();
        triggerSync();
    };

    const value = useMemo(
        () => ({
            initialPlanUuid: initialPlan?.uuid,
            lastModified: initialPlan?.lastModified,
            planName,
            exercises,
            currentExercise,
            exerciseName,
            sets,
            setPlanName,
            goToOverview,
            goToEditor,
            setExerciseName,
            addSet,
            removeSet,
            updateSet,
            saveExercise,
            cancelExercise,
            resetForm,
            onSavePlan,
            daysOfWeek,
            setDaysOfWeek,
            removeExerciseByIndex,
        }),
        [initialPlan?.uuid, initialPlan?.lastModified, planName, daysOfWeek, exercises, currentExercise, exerciseName, sets],
    );

    return <PlanFormContext.Provider value={value}>{children}</PlanFormContext.Provider>;
};

export const usePlanForm = () => {
    const context = useContext(PlanFormContext);
    if (!context) {
        throw new Error('usePlanForm must be used inside PlanFormProvider');
    }
    return context;
};
