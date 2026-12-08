import {View} from 'react-native';
import CustomButton from '../../../common/cuctomBtn/CustomButton';

const PlanOverviewFooter = ({onAddExercise, onSavePlan, isPlanLoading}) => {
    return (
        <View style={{alignItems: 'center', paddingBottom: 40}}>
            <CustomButton onPress={onAddExercise} text={'dodaj ćwiczenie'} type={'secondary'} />
            <CustomButton onPress={onSavePlan} text={'ZAPISZ PLAN'} isLoading={isPlanLoading} />

            <CustomButton onPress={onAddExercise} text={'dodaj ćwiczenie'} type={'secondary-add'} />
            <CustomButton onPress={onAddExercise} text={'dodaj ćwiczenie'} type={'special-claw'} />
            <CustomButton onPress={onAddExercise} text={'dodaj ćwiczenie'} type={'special-timer'} />
        </View>
    );
};
export default PlanOverviewFooter;
