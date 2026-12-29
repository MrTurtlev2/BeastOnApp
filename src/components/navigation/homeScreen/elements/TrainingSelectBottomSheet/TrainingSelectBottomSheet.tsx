import {useState} from 'react';
import {ListRenderItem, Text, TouchableOpacity, View} from 'react-native';
import {BottomSheetFlatList} from '@gorhom/bottom-sheet';
import {useTranslation} from 'react-i18next';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {IExercise, ITrainingPlan} from '../../../../../constants/interfaces';
import CustomButton from '../../../../common/cuctomBtn/CustomButton';
import {usePlural} from '../../../../../hooks/usePlural';
import {style} from './Style';

type TrainingSelectBottomSheetProps = {
    trainings: ITrainingPlan[];
    dayAccusative: string;
    onSelectTraining: (uuid: string) => void;
    onCreatePlan: () => void;
};

const MAX_LISTED_EXERCISES = 4;

const TrainingSelectBottomSheet = ({trainings, dayAccusative, onSelectTraining, onCreatePlan}: TrainingSelectBottomSheetProps) => {
    const {t} = useTranslation();
    const plural = usePlural();
    const insets = useSafeAreaInsets();
    const [pickedUuid, setPickedUuid] = useState<string | null>(null);
    const selectedPlan = trainings.find(plan => plan.uuid === pickedUuid) ?? trainings[0];

    const getExercisesSummary = (exercises: IExercise[]) => {
        const names = exercises.map(exercise => exercise.name);
        if (names.length <= MAX_LISTED_EXERCISES) return names.join(', ');
        const listed = names.slice(0, MAX_LISTED_EXERCISES - 1);
        return `${listed.join(', ')} ${t('and')} ${plural('others', names.length - listed.length)}`;
    };

    const renderItem: ListRenderItem<ITrainingPlan> = ({item}) => {
        const isSelected = item.uuid === selectedPlan?.uuid;
        return (
            <TouchableOpacity
                onPress={() => setPickedUuid(item.uuid)}
                accessibilityRole="radio"
                accessibilityState={{checked: isSelected}}
                style={[style.card, isSelected && style.selectedCard]}>
                <View style={[style.radio, isSelected && style.selectedRadio]} />
                <View style={style.cardContent}>
                    <View style={style.cardHeader}>
                        <Text style={style.planName} numberOfLines={1}>
                            {item.name}
                        </Text>
                        <Text style={style.planInfo}>{plural('exercises', item.exercises.length)}</Text>
                    </View>
                    <Text style={style.planInfo} numberOfLines={2}>
                        {getExercisesSummary(item.exercises)}
                    </Text>
                </View>
            </TouchableOpacity>
        );
    };

    return (
        <View style={[style.main, {paddingBottom: insets.bottom + 12}]}>
            <Text style={style.title}>{t('pickPlanForDay', {day: dayAccusative})}</Text>
            <BottomSheetFlatList
                data={trainings}
                renderItem={renderItem}
                keyExtractor={(item: ITrainingPlan) => item.uuid}
                style={style.list}
                contentContainerStyle={style.listContent}
                showsVerticalScrollIndicator={false}
                ListEmptyComponent={<Text style={style.emptyText}>{t('noTrainingsAvailable')}</Text>}
            />
            {selectedPlan && (
                <CustomButton onPress={() => onSelectTraining(selectedPlan.uuid)} text={t('setPlanForDay', {day: dayAccusative})} />
            )}
            <CustomButton onPress={onCreatePlan} text={`+ ${t('newPlan')}`} type="text" />
        </View>
    );
};

export default TrainingSelectBottomSheet;
