import {View} from 'react-native';
import {useTranslation} from 'react-i18next';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import CustomButton from '../../../common/cuctomBtn/CustomButton';
import {style} from '../Style';

interface IPlanOverviewFooter {
    onSavePlan: () => void;
    isSaveDisabled: boolean;
}

const PlanOverviewFooter = ({onSavePlan, isSaveDisabled}: IPlanOverviewFooter) => {
    const {t} = useTranslation();
    const insets = useSafeAreaInsets();

    return (
        <View style={[style.footer, {paddingBottom: insets.bottom + 18}]}>
            <CustomButton onPress={onSavePlan} text={t('savePlan')} disabled={isSaveDisabled} />
        </View>
    );
};
export default PlanOverviewFooter;
