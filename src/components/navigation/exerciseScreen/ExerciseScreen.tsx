import {useTranslation} from 'react-i18next';
import Layout from '../../common/layout/Layout';
import {useAppSelector} from '../../../store';
import {isExerciseDone, isTrainingDone} from '../../../store/currentTrainingSlice';
import CurrentSet from './elements/CurrentSet';
import ExerciseCompleted from './elements/ExerciseCompleted';
import TrainingCompleted from './elements/TrainingCompleted';

const ExerciseScreen = () => {
    const {t} = useTranslation();
    const session = useAppSelector(state => state.currentTraining.session);
    const exerciseIndex = session?.currentExerciseIndex ?? 0;
    const isCompleted = !!session && isExerciseDone(session, exerciseIndex);

    const planLabel = t('planLabel', {name: session?.planName, interpolation: {escapeValue: false}});

    const renderContent = () => {
        if (!session) return null;
        if (isTrainingDone(session)) return <TrainingCompleted session={session} />;
        if (isCompleted) return <ExerciseCompleted session={session} />;
        return <CurrentSet key={`${exerciseIndex}-${session.completedSets[exerciseIndex]}`} session={session} />;
    };

    return (
        <Layout
            hasBackArrow
            backLabel={session && !isCompleted ? planLabel : undefined}
            bgImageType={isCompleted ? 'break' : 'right-center'}>
            {renderContent()}
        </Layout>
    );
};

export default ExerciseScreen;
