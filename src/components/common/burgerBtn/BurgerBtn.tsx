import {StyleProp, StyleSheet, TouchableOpacity, ViewStyle} from 'react-native';
import BurgerSvg from '../../../assets/images/svg/BurgerSvg';
import {Colors} from '../../../constants/Colors';

interface IBurgerBtn {
    onPress: () => void;
    accessibilityLabel: string;
    style?: StyleProp<ViewStyle>;
}

const BurgerBtn = ({onPress, accessibilityLabel, style}: IBurgerBtn) => (
    <TouchableOpacity onPress={onPress} accessibilityRole="button" accessibilityLabel={accessibilityLabel} style={[styles.main, style]}>
        <BurgerSvg width={24} height={24} viewBox="4 0 26.25 26.25" color={Colors.lightPink} />
    </TouchableOpacity>
);

export default BurgerBtn;

const styles = StyleSheet.create({
    main: {
        width: 48,
        height: 48,
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: 14,
        backgroundColor: Colors.cardGrey,
    },
});
