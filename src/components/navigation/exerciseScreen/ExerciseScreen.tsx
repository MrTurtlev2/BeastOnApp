import Layout from '../../common/layout/Layout';
import {useAppSelector} from '../../../store';
import {isExerciseDone, isTrainingDone} from '../../../store/currentTrainingSlice';
import CurrentSet from './elements/CurrentSet';
import ExerciseCompleted from './elements/ExerciseCompleted';
import TrainingCompleted from './elements/TrainingCompleted';

const ExerciseScreen = () => {
    const session = useAppSelector(state => state.currentTraining.session);
    const exerciseIndex = session?.currentExerciseIndex ?? 0;
    const isCompleted = !!session && isExerciseDone(session, exerciseIndex);

    const renderContent = () => {
        if (!session) return null;
        if (isTrainingDone(session)) return <TrainingCompleted session={session} />;
        if (isCompleted) return <ExerciseCompleted session={session} />;
        return <CurrentSet key={`${exerciseIndex}-${session.completedSets[exerciseIndex]}`} session={session} />;
    };

    return (
        <Layout hasBackArrow bgImageType={isCompleted ? 'break' : 'right-center'}>
            {renderContent()}
        </Layout>
    );
};

export default ExerciseScreen;
