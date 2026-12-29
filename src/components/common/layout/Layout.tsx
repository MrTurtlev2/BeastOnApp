import {BackHandler, Image, StyleProp, Text, TouchableOpacity, View} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import {DrawerNavigationProp} from '@react-navigation/drawer';
import BurgerBtn from '../burgerBtn/BurgerBtn';
import CustomIcon from '../customIcon/CustomIcon';
import {IconFontEnum} from '../../../constants/interfaces';
import {useTranslation} from 'react-i18next';
import {style} from './Style';
import TopLeftMainMonkey from '../../../assets/images/png/layout/top-left-main-monkey.png';
import RightCenterMainMonkey from '../../../assets/images/png/layout/right-center-main-monkey.png';
import TopCenterMainMonkey from '../../../assets/images/png/layout/top-center-main-monkey.png';
import LeftBottomMainMonkey from '../../../assets/images/png/layout/bottom-left-main-monkey.png';
import BreakMonkey from '../../../assets/images/png/layout/break-monkey.png';
import {ReactNode, useCallback, useEffect} from 'react';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {Colors} from '../../../constants/Colors';

type LayoutProps = {
    children?: ReactNode;
    hasBurger?: boolean;
    hasBackArrow?: boolean;
    backLabel?: string;
    bgImageType?: 'left-top' | 'right-center' | 'top-center' | 'left-bottom' | 'break' | 'none';
    customStyle?: StyleProp<any>;
    onGoBack?: () => void;
    horizontalSpace?: boolean;
};

export default function Layout({
    children,
    hasBurger = false,
    hasBackArrow = false,
    backLabel,
    bgImageType = 'left-top',
    customStyle,
    onGoBack,
    horizontalSpace,
}: LayoutProps) {
    const navigation = useNavigation<DrawerNavigationProp<any>>();
    const {t} = useTranslation();
    const insets = useSafeAreaInsets();
    const navigationIconPosition = insets.top + 16;

    const handleBgImage = () => {
        if (bgImageType === 'none') return null;
        if (bgImageType === 'left-top') return <Image style={style.bgImageLeftTop} source={TopLeftMainMonkey} />;
        if (bgImageType === 'right-center') return <Image style={style.bgImageRightCenter} source={RightCenterMainMonkey} />;
        if (bgImageType === 'top-center')
            return <Image style={style.bgImageTopCenter} source={TopCenterMainMonkey} resizeMode={'stretch'} />;
        if (bgImageType === 'left-bottom')
            return <Image style={style.bgImageLeftBottom} source={LeftBottomMainMonkey} resizeMode={'stretch'} />;
        if (bgImageType === 'break') return <Image style={style.bgImageBreak} source={BreakMonkey} resizeMode={'stretch'} />;
    };

    const handleBackArrow = useCallback(() => {
        if (onGoBack) {
            onGoBack();
            return true;
        }
        if (hasBackArrow) {
            if (navigation.canGoBack()) {
                navigation.goBack();
            }
            return true;
        }
        return true;
    }, [navigation, onGoBack, hasBackArrow]);

    const handleBurgerPress = () => navigation.openDrawer();

    useEffect(() => {
        if (!hasBurger && !hasBackArrow && !onGoBack) {
            return;
        }
        const backHandler = BackHandler.addEventListener('hardwareBackPress', handleBackArrow);
        return () => backHandler.remove();
    }, [handleBackArrow, hasBurger, hasBackArrow, onGoBack]);

    return (
        <View style={[style.main, horizontalSpace && {paddingHorizontal: 20}, customStyle]}>
            {handleBgImage()}
            {hasBurger && (
                <BurgerBtn
                    onPress={handleBurgerPress}
                    accessibilityLabel={t('openMenu')}
                    style={[style.burgerBtn, {top: navigationIconPosition}]}
                />
            )}
            {hasBackArrow && (
                <TouchableOpacity
                    onPress={handleBackArrow}
                    accessibilityRole="button"
                    accessibilityLabel={t('goBack')}
                    style={[style.backArrowBtn, {top: navigationIconPosition}]}>
                    <CustomIcon name="chevron-left" font={IconFontEnum.Feather} size={28} color={Colors.dirtyWhite} />
                </TouchableOpacity>
            )}
            {hasBackArrow && !!backLabel && (
                <Text style={[style.backLabel, {top: navigationIconPosition}]} numberOfLines={1}>
                    {backLabel}
                </Text>
            )}
            {children}
        </View>
    );
}
