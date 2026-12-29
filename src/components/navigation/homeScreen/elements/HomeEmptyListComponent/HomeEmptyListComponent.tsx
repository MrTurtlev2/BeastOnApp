import React from 'react';
import {Text, View} from 'react-native';
import Animated from 'react-native-reanimated';
import {useTranslation} from 'react-i18next';
import {style} from './Style';
import {IconFontEnum, IHomeEmptyListComponent} from '../../../../../constants/interfaces';
import ListSvg from '../../../../../assets/images/svg/buttons/ListSvg';
import ActionCard from './elements/ActionCard';
import EmptyPlansNotice from './elements/EmptyPlansNotice';
import CustomIcon from '../../../../common/customIcon/CustomIcon';
import {Colors} from '../../../../../constants/Colors';
import {getSlideEntering} from '../../../../../helpers/animations';

const HomeEmptyListComponent = ({onCreatePlan, onAssignPlan, hasNoPlansAtAll, isToday, slideDirection}: IHomeEmptyListComponent) => {
    const {t} = useTranslation();

    return (
        <View style={style.container}>
            <Animated.View entering={getSlideEntering(slideDirection)} style={style.messageWrapper}>
                <Text style={style.messageTitle}>{t(isToday ? 'freeToday' : 'freeDay')}</Text>
                <Text style={style.messageSubtitle}>{t('freeDaySubtitle')}</Text>
            </Animated.View>
            <Animated.View entering={getSlideEntering(slideDirection, 1)} style={style.cardsWrapper}>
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
            </Animated.View>
        </View>
    );
};

export default HomeEmptyListComponent;
