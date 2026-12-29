import {nanoid} from 'nanoid/non-secure';
import {ITrainingPlan} from '../constants/interfaces';

/** Uzupełnia uuid ćwiczeń w planach zapisanych, zanim ćwiczenia je dostały */
export const withExerciseUuids = (plans: ITrainingPlan[]): ITrainingPlan[] =>
    plans.map(plan => ({
        ...plan,
        exercises: (plan.exercises ?? []).map(exercise => ({...exercise, uuid: exercise.uuid || nanoid()})),
    }));
