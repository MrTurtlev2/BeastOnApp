import {useTranslation} from 'react-i18next';
import BottomSheetContent from '../../../common/bottomSheet/BottomSheetContent';
import CustomButton from '../../../common/cuctomBtn/CustomButton';

const ReassignDayBottomValidator = ({onConfirm, onCancel}) => {
    const {t} = useTranslation();
    return (
        <BottomSheetContent message={t('AddPlanReassignValidationMsg')}>
            <CustomButton onPress={onConfirm} text={t('reassignPlan')} type={'primary'} />
            <CustomButton onPress={onCancel} text={t('cancel')} type={'secondary'} />
        </BottomSheetContent>
    );
};
export default ReassignDayBottomValidator;
