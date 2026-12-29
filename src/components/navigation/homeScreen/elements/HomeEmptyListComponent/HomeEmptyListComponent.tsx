import React from 'react';
import {Text, View} from 'react-native';
import {useTranslation} from 'react-i18next';
import {style} from './Style';
import {IconFontEnum, IHomeEmptyListComponent} from '../../../../../constants/interfaces';
import ListSvg from '../../../../../assets/images/svg/buttons/ListSvg';
import ActionCard from './elements/ActionCard';
import EmptyPlansNotice from './elements/EmptyPlansNotice';
import CustomIcon from '../../../../common/customIcon/CustomIcon';
import {Colors} from '../../../../../constants/Colors';

const HomeEmptyListComponent = ({onCreatePlan, onAssignPlan, hasNoPlansAtAll, isToday}: IHomeEmptyListComponent) => {
    const {t} = useTranslation();

    return (
        <View style={style.container}>
            <View style={style.messageWrapper}>
                <Text style={style.messageTitle}>{t(isToday ? 'freeToday' : 'freeDay')}</Text>
                <Text style={style.messageSubtitle}>{t('freeDaySubtitle')}</Text>
            </View>
            <View style={style.cardsWrapper}>
                <ActionCard
                    title={t('createNewPlan')}
                    subtitle={t(hasNoPlansAtAll ? 'startTrainingAdventure' : 'createPlanForThisDay')}
                    onPress={onCreatePlan}
                    renderIcon={() => <CustomIcon name={'plus'} font={IconFontEnum.Entypo} color={Colors.white} size={34} />}
                />
                {hasNoPlansAtAll ? (
                    <EmptyPlansNotice />
                ) : (
                    <ActionCard
                        title={t('yourPlans')}
                        subtitle={t('pickExistingPlan')}
                        onPress={onAssignPlan}
                        renderIcon={() => <ListSvg width={28} height={25} />}
                    />
                )}
            </View>
        </View>
    );
};

export default HomeEmptyListComponent;
