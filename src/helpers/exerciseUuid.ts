import {nanoid} from 'nanoid/non-secure';
import {ITrainingPlan} from '../constants/interfaces';

export const withExerciseUuids = (plans: ITrainingPlan[]): ITrainingPlan[] =>
    plans.map(plan => ({
        ...plan,
        exercises: (plan.exercises ?? []).map(exercise => ({...exercise, uuid: exercise.uuid || nanoid()})),
    }));
