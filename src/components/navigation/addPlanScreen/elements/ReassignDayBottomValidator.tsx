import {useTranslation} from 'react-i18next';
import {BottomSheetView} from '@gorhom/bottom-sheet';
import CustomButton from '../../../common/cuctomBtn/CustomButton';
import {StyleSheet, Text} from 'react-native';
import {baseText} from '../../../../constants/GlobalStyles';

const ReassignDayBottomValidator = ({onConfirm, onCancel}) => {
    const {t} = useTranslation();
    return (
        <BottomSheetView style={styles.main}>
            <Text style={styles.msg}>{t('AddPlanReassignValidationMsg')}</Text>
            <CustomButton onPress={onConfirm} text={t('reassignPlan')} type={'primary'} />
            <CustomButton onPress={onCancel} text={t('cancel')} type={'secondary'} />
        </BottomSheetView>
    );
};
export default ReassignDayBottomValidator;

const styles = StyleSheet.create({
    main: {
        paddingBottom: 50,
        paddingHorizontal: 10,
    },
    msg: {
        ...baseText,
        textAlign: 'justify',
        marginVertical: 10,
    },
});
