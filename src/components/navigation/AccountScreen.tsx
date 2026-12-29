import {useRef, useState} from 'react';
import {Pressable, Text, View} from 'react-native';
import {useTranslation} from 'react-i18next';
import Layout from '../common/layout/Layout';
import {useAppDispatch, useAppSelector} from '../../store';
import {Colors} from '../../constants/Colors';
import {Fonts} from '../../constants/Fonts';
import i18n from '../../language/i18n';
import {removeAccountAsync} from '../../api/Auth';
import * as SecureStore from 'expo-secure-store';
import CustomButton from '../common/cuctomBtn/CustomButton';
import CustomBottomSheet from '../common/bottomSheet/CustomBottomSheet';
import BottomSheet, {BottomSheetView} from '@gorhom/bottom-sheet';
import {baseText} from '../../constants/GlobalStyles';

const AccountScreen = () => {
    const {t} = useTranslation();
    const dispatch = useAppDispatch();
    const user = useAppSelector(state => state.user.userData);

    const confirmSheetRef = useRef<BottomSheet>(null);
    const [isRemoving, setIsRemoving] = useState(false);

    const removeAccount = async () => {
        if (isRemoving) return;
        setIsRemoving(true);
        const isRemoved = await removeAccountAsync();
        setIsRemoving(false);
        if (!isRemoved) return;

        await SecureStore.deleteItemAsync('userToken');
        await SecureStore.deleteItemAsync('refreshToken');
        dispatch({type: 'RESET'});
    };

    return (
        <Layout hasBurger bgImageType="none" customStyle={{paddingHorizontal: 24, paddingTop: 110}}>
            <Text
                style={{
                    color: Colors.white,
                    fontFamily: Fonts.bold,
                    fontSize: 30,
                    marginBottom: 32,
                }}>
                {t('myAccount')}
            </Text>
            <View style={{gap: 18}}>
                <View>
                    <Text style={{color: '#aaa', fontFamily: Fonts.regular, fontSize: 14}}>{t('myAccount')}</Text>
                    <Text
                        style={{
                            color: Colors.white,
                            fontFamily: Fonts.regular,
                            fontSize: 20,
                        }}>
                        {user?.customerName || '—'}
                    </Text>
                </View>
                <View>
                    <Text style={{color: '#aaa', fontFamily: Fonts.regular, fontSize: 14}}>{t('email')}</Text>
                    <Text
                        style={{
                            color: Colors.white,
                            fontFamily: Fonts.regular,
                            fontSize: 20,
                        }}>
                        {user?.email || '—'}
                    </Text>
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
                <CustomButton onPress={() => confirmSheetRef.current?.expand()} text={t('removeAccount')} type={'secondary'} />
            </View>
            <CustomBottomSheet ref={confirmSheetRef}>
                <BottomSheetView style={{paddingBottom: 50, paddingHorizontal: 10}}>
                    <Text
                        style={{
                            ...baseText,
                            textAlign: 'center',
                            marginVertical: 10,
                        }}>
                        {t('confirmRemoveAccountMsg')}
                    </Text>
                    <CustomButton onPress={removeAccount} text={t('confirmRemove')} isLoading={isRemoving} />
                    <CustomButton onPress={() => confirmSheetRef.current?.close()} text={t('cancel')} type={'secondary'} />
                </BottomSheetView>
            </CustomBottomSheet>
        </Layout>
    );
};

export default AccountScreen;
