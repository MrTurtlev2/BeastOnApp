import {Text, View} from 'react-native';
import {useTranslation} from 'react-i18next';
import CircleBtn from '../../../common/CircleBtn/CircleBtn';
import CustomIcon from '../../../common/customIcon/CustomIcon';
import {IconFontEnum} from '../../../../constants/interfaces';
import {Colors} from '../../../../constants/Colors';
import {style} from '../Style';

const EmptyExercises = ({onAddExercise}: {onAddExercise: () => void}) => {
    const {t} = useTranslation();

    return (
        <View style={style.empty}>
            <Text style={style.emptyTitle}>{t('emptyPlanTitle')}</Text>
            <Text style={style.emptySubtitle}>{t('emptyPlanSubtitle')}</Text>
            <CircleBtn
                size={64}
                icon={<CustomIcon name="plus" font={IconFontEnum.Entypo} color={Colors.white} size={36} />}
                onPress={onAddExercise}
                accessibilityLabel={t('addExercise')}
            />
        </View>
    );
};

export default EmptyExercises;
