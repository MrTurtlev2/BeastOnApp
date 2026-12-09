import {Text, View} from 'react-native';
import {useTranslation} from 'react-i18next';
import Layout from '../common/layout/Layout';
import {useAppSelector} from '../../store';
import {Colors} from '../../constants/Colors';
import {Fonts} from '../../constants/Fonts';
import i18n from '../../language/i18n';
import {Pressable} from 'react-native';

const AccountScreen = () => {
    const {t} = useTranslation();
    const user = useAppSelector(state => state.user.userData);

    return (
        <Layout hasBurger bgImageType="none" customStyle={{paddingHorizontal: 24, paddingTop: 110}}>
            <Text style={{color: Colors.white, fontFamily: Fonts.bold, fontSize: 30, marginBottom: 32}}>{t('myAccount')}</Text>
            <View style={{gap: 18}}>
                <View>
                    <Text style={{color: '#aaa', fontFamily: Fonts.regular, fontSize: 14}}>{t('myAccount')}</Text>
                    <Text style={{color: Colors.white, fontFamily: Fonts.regular, fontSize: 20}}>
                        {user?.customerName || '—'}
                    </Text>
                </View>
                <View>
                    <Text style={{color: '#aaa', fontFamily: Fonts.regular, fontSize: 14}}>{t('email')}</Text>
                    <Text style={{color: Colors.white, fontFamily: Fonts.regular, fontSize: 20}}>{user?.email || '—'}</Text>
                </View>
                <View>
                    <Text style={{color: '#aaa', fontFamily: Fonts.regular, fontSize: 14}}>{t('language')}</Text>
                    <View style={{flexDirection: 'row', gap: 20, marginTop: 8}}>
                        <Pressable onPress={() => i18n.changeLanguage('pl')}>
                            <Text style={{color: Colors.white, fontFamily: Fonts.regular, fontSize: 18}}>Polski</Text>
                        </Pressable>
                        <Pressable onPress={() => i18n.changeLanguage('en')}>
                            <Text style={{color: Colors.white, fontFamily: Fonts.regular, fontSize: 18}}>English</Text>
                        </Pressable>
                    </View>
                </View>
            </View>
        </Layout>
    );
};

export default AccountScreen;
