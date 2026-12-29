import CustomButton from '../../../common/cuctomBtn/CustomButton';
import BottomSheetContent from '../../../common/bottomSheet/BottomSheetContent';
import {useTranslation} from 'react-i18next';

const ExitWithChangesBottomSheet = ({onExitWithSave, onExitWithoutSave, onCancel, isSaveDisabled}) => {
    const {t} = useTranslation();
    return (
        <BottomSheetContent>
            <CustomButton onPress={onExitWithSave} text={t('saveAndExit')} disabled={isSaveDisabled} />
            <CustomButton onPress={onExitWithoutSave} text={t('exitWithoutSaving')} type={'secondary'} />
            <CustomButton onPress={onCancel} text={t('cancel')} type={'secondary'} />
        </BottomSheetContent>
    );
};
export default ExitWithChangesBottomSheet;
