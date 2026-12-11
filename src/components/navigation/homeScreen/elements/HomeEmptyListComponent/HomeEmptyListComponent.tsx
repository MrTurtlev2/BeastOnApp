import React from 'react';
import {View} from 'react-native';
import {useTranslation} from 'react-i18next';
import {style} from './Style';
import {IconFontEnum, IHomeEmptyListComponent} from '../../../../../constants/interfaces';
import ListSvg from '../../../../../assets/images/svg/buttons/ListSvg';
import ActionCard from './elements/ActionCard';
import EmptyPlansNotice from './elements/EmptyPlansNotice';
import CustomIcon from '../../../../common/customIcon/CustomIcon';
import {Colors} from '../../../../../constants/Colors';

const HomeEmptyListComponent = ({onCreatePlan, onAssignPlan, hasNoPlansAtAll}: IHomeEmptyListComponent) => {
    const {t} = useTranslation();

    return (
        <View style={style.container}>
            <View style={style.cardsWrapper}>
                <ActionCard
                    title={t('createNewPlan')}
                    subtitle={t('startTrainingAdventure')}
                    onPress={onCreatePlan}
                    renderIcon={() => <CustomIcon name={'plus'} font={IconFontEnum.Entypo} color={Colors.white} size={40} />}
                />
                {hasNoPlansAtAll ? (
                    <EmptyPlansNotice />
                ) : (
                    <ActionCard
                        title={t('yourPlans')}
                        subtitle={t('pickExistingPlan')}
                        onPress={onAssignPlan}
                        renderIcon={() => <ListSvg width={41} height={37} />}
                    />
                )}
            </View>
        </View>
    );
};

export default HomeEmptyListComponent;
