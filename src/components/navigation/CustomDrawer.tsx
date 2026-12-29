import {StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import DrawShapeSvg from '../../assets/images/svg/DrawerShapeSvg';
import BurgerSvg from '../../assets/images/svg/BurgerSvg';
import {Fonts} from '../../constants/Fonts';
import {Colors} from '../../constants/Colors';
import * as SecureStore from 'expo-secure-store';
import {useAppDispatch} from '../../store';
import {useTranslation} from 'react-i18next';
import {DrawerContentComponentProps} from '@react-navigation/drawer';

export default function CustomDrawer(props: DrawerContentComponentProps) {
    const {navigation} = props;
    const appDispatch = useAppDispatch();
    const {t} = useTranslation();

    const logout = async () => {
        await SecureStore.deleteItemAsync('userToken');
        await SecureStore.deleteItemAsync('refreshToken');
        appDispatch({type: 'RESET'});
    };

    return (
        <View style={{flex: 1}}>
            <DrawShapeSvg />

            <TouchableOpacity onPress={() => navigation.closeDrawer()} style={styles.burgerBtn}>
                <BurgerSvg />
            </TouchableOpacity>
            <View style={styles.container}>
                {__DEV__ && (
                    <TouchableOpacity onPress={() => navigation.navigate('ComponentLibrary')}>
                        <Text style={styles.itemText}>{'DEV Biblioteka'}</Text>
                    </TouchableOpacity>
                )}
                <TouchableOpacity onPress={() => navigation.navigate('Home')}>
                    <Text style={styles.itemText}>{t('Home')}</Text>
                </TouchableOpacity>
                {/*<View style={styles.separator} />*/}
                {/*<TouchableOpacity onPress={() => navigation.navigate('Settings')}>*/}
                {/*    <Text style={styles.itemText}>{t('settings')}</Text>*/}
                {/*</TouchableOpacity>*/}
                <View style={styles.separator} />
                <TouchableOpacity onPress={() => navigation.navigate('Account')}>
                    <Text style={styles.itemText}>{t('myAccount')}</Text>
                </TouchableOpacity>
                <View style={styles.separator} />
                <TouchableOpacity onPress={logout}>
                    <Text style={styles.itemText}>{t('logOut')}</Text>
                </TouchableOpacity>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    burgerBtn: {
        position: 'absolute',
        zIndex: 1,
        right: 0,
        top: 40,
        alignItems: 'center',
        justifyContent: 'center',
    },
    container: {
        flex: 1,
        position: 'absolute',
        top: 150,
        right: 0,
    },
    itemText: {
        fontFamily: Fonts.regular,
        color: Colors.white,
        fontSize: 20,
    },
    separator: {
        height: 1,
        width: 150,
        backgroundColor: '#4E4E4E',
        marginVertical: 30,
    },
});
