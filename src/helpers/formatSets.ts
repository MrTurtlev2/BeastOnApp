import {IExerciseSet} from '../constants/interfaces';

const formatRange = (values: number[]) => {
    const min = Math.min(...values);
    const max = Math.max(...values);
    return min === max ? `${min}` : `${min}–${max}`;
};

export const formatSets = (sets: IExerciseSet[]) =>
    `${formatRange(sets.map(set => set.weight))} kg × ${formatRange(sets.map(set => set.repetitions))}`;
