import {Text, TouchableOpacity, View} from 'react-native';
import {style} from '../Style';
import CircleBtn from '../../../../../common/CircleBtn/CircleBtn';
import {ReactNode} from 'react';
import CustomIcon from '../../../../../common/customIcon/CustomIcon';
import {IconFontEnum} from '../../../../../../constants/interfaces';
import {Colors} from '../../../../../../constants/Colors';

interface IActionCard {
    title: string;
    subtitle: string;
    onPress: () => void;
    renderIcon: () => ReactNode;
}

const ActionCard = ({title, subtitle, onPress, renderIcon}: IActionCard) => (
    <TouchableOpacity style={style.card} onPress={onPress} activeOpacity={0.85}>
        <CircleBtn size={60} icon={renderIcon()} />

        <View style={style.cardTextContainer}>
            <Text style={style.cardTitle}>{title}</Text>
            <Text style={style.cardSubtitle}>{subtitle}</Text>
        </View>

        <CustomIcon name="chevron-right" size={24} color={Colors.lightPink} font={IconFontEnum.Feather} />
    </TouchableOpacity>
);

export default ActionCard;
