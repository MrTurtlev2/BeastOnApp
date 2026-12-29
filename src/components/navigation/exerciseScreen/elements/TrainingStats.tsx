import {StyleSheet, Text, View} from 'react-native';
import {Colors} from '../../../../constants/Colors';
import {Fonts} from '../../../../constants/Fonts';
import {IExerciseSet} from '../../../../constants/interfaces';

interface ITrainingStats {
    stats: {label: string; value: number}[];
}

export const getTotalWeight = (sets: IExerciseSet[]) =>
    Math.round(sets.reduce((sum, set) => sum + set.weight * set.repetitions, 0) * 10) / 10;

const TrainingStats = ({stats}: ITrainingStats) => (
    <View style={styles.main}>
        {stats.map(({label, value}) => (
            <View key={label} style={styles.item}>
                <Text style={styles.value} numberOfLines={1} adjustsFontSizeToFit>
                    {value}
                </Text>
                <Text style={styles.label}>{label}</Text>
            </View>
        ))}
    </View>
);

export default TrainingStats;

const styles = StyleSheet.create({
    main: {
        flexDirection: 'row',
        paddingVertical: 16,
        paddingHorizontal: 8,
        borderRadius: 16,
        borderWidth: 1,
        borderColor: Colors.borderGrey,
        backgroundColor: Colors.cardGrey,
    },
    item: {
        flex: 1,
        alignItems: 'center',
    },
    value: {
        fontSize: 28,
        fontFamily: Fonts.bold,
        color: Colors.dirtyWhite,
    },
    label: {
        fontSize: 13,
        fontFamily: Fonts.regular,
        color: Colors.mutedText,
    },
});
