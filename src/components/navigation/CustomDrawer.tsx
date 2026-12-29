import {StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import DrawShapeSvg from '../../assets/images/svg/DrawerShapeSvg';
import BurgerBtn from '../common/burgerBtn/BurgerBtn';
import CustomIcon from '../common/customIcon/CustomIcon';
import {IconFontEnum} from '../../constants/interfaces';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {Fonts} from '../../constants/Fonts';
import {Colors} from '../../constants/Colors';
import {APP_VERSION} from '../../constants/version';
import * as SecureStore from 'expo-secure-store';
import {useAppDispatch} from '../../store';
import {useTranslation} from 'react-i18next';
import {DrawerContentComponentProps} from '@react-navigation/drawer';

export default function CustomDrawer(props: DrawerContentComponentProps) {
    const {navigation, state} = props;
    const insets = useSafeAreaInsets();
    const appDispatch = useAppDispatch();
    const {t} = useTranslation();

    const logout = async () => {
        await SecureStore.deleteItemAsync('userToken');
        await SecureStore.deleteItemAsync('refreshToken');
        appDispatch({type: 'RESET'});
    };

    const currentRoute = state.routeNames[state.index];

    const items = [
        {key: 'Home', label: t('Home'), icon: 'home', onPress: () => navigation.navigate('Home')},
        {key: 'Account', label: t('myAccount'), icon: 'user', onPress: () => navigation.navigate('Account')},
        ...(__DEV__
            ? [{key: 'ComponentLibrary', label: 'DEV Biblioteka', icon: 'layers', onPress: () => navigation.navigate('ComponentLibrary')}]
            : []),
        {key: 'logOut', label: t('logOut'), icon: 'log-out', onPress: logout},
    ];

    return (
        <View style={styles.main}>
            <DrawShapeSvg />
            <BurgerBtn
                onPress={() => navigation.closeDrawer()}
                accessibilityLabel={t('closeMenu')}
                style={[styles.burgerBtn, {top: insets.top + 16}]}
            />
            <View style={styles.container}>
                {items.map(({key, label, icon, onPress}) => {
                    const isActive = key === currentRoute;
                    return (
                        <TouchableOpacity
                            key={key}
                            onPress={onPress}
                            accessibilityRole="button"
                            accessibilityState={{selected: isActive}}
                            style={styles.item}>
                            <CustomIcon name={icon} font={IconFontEnum.Feather} color={Colors.lightPink} />
                            <Text style={[styles.itemText, isActive && styles.activeItemText]}>{label}</Text>
                        </TouchableOpacity>
                    );
                })}
            </View>
            <Text style={[styles.version, {bottom: insets.bottom + 40}]}>v{APP_VERSION}</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    main: {
        flex: 1,
    },
    burgerBtn: {
        position: 'absolute',
        zIndex: 1,
        right: 0,
    },
    container: {
        position: 'absolute',
        top: 170,
        right: 0,
        width: 200,
    },
    item: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 14,
        minHeight: 68,
        borderBottomWidth: 1,
        borderBottomColor: Colors.borderGrey,
    },
    itemText: {
        flex: 1,
        fontSize: 20,
        fontFamily: Fonts.regular,
        color: Colors.white,
    },
    activeItemText: {
        fontFamily: Fonts.bold,
        color: Colors.lightPink,
    },
    version: {
        position: 'absolute',
        right: 0,
        fontSize: 13,
        fontFamily: Fonts.regular,
        color: Colors.lightGrey,
    },
});
