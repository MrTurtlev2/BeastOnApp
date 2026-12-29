import {useRef, useState} from 'react';
import {StyleSheet, Text, View} from 'react-native';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {useTranslation} from 'react-i18next';
import Layout from '../common/layout/Layout';
import {useAppDispatch, useAppSelector} from '../../store';
import {setLanguage} from '../../store/settingsSlice';
import type {AppLanguage} from '../../language/i18n';
import {Colors} from '../../constants/Colors';
import {Fonts} from '../../constants/Fonts';
import {removeAccountAsync} from '../../api/Auth';
import * as SecureStore from 'expo-secure-store';
import CustomButton from '../common/cuctomBtn/CustomButton';
import CustomIcon from '../common/customIcon/CustomIcon';
import SegmentedControl from '../common/segmentedControl/SegmentedControl';
import {IconFontEnum} from '../../constants/interfaces';
import CustomBottomSheet from '../common/bottomSheet/CustomBottomSheet';
import BottomSheet, {BottomSheetView} from '@gorhom/bottom-sheet';
import {baseText} from '../../constants/GlobalStyles';

const LANGUAGES: {value: AppLanguage; label: string}[] = [
    {value: 'pl', label: 'Polski'},
    {value: 'en', label: 'English'},
];

const AccountScreen = () => {
    const {t, i18n} = useTranslation();
    const insets = useSafeAreaInsets();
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
        <Layout hasBurger bgImageType="left-bottom">
            <View style={[styles.content, {paddingTop: insets.top + 80, paddingBottom: insets.bottom + 18}]}>
                <Text style={styles.title}>{t('myAccount')}</Text>
                <View style={styles.card}>
                    <CustomIcon name="email" font={IconFontEnum.MaterialIcons} color={Colors.lightPink} />
                    <View style={styles.cardText}>
                        <Text style={styles.label}>{t('email')}</Text>
                        <Text style={styles.email} numberOfLines={1}>
                            {user?.email || '—'}
                        </Text>
                    </View>
                </View>
                <Text style={styles.label}>{t('language')}</Text>
                <SegmentedControl
                    options={LANGUAGES}
                    value={i18n.language as AppLanguage}
                    onChange={language => dispatch(setLanguage(language))}
                />
                <View style={styles.spacer} />
                <CustomButton onPress={() => confirmSheetRef.current?.expand()} text={t('removeAccount')} type={'secondary-remove'} />
            </View>
            <CustomBottomSheet ref={confirmSheetRef}>
                <BottomSheetView style={styles.sheet}>
                    <Text style={styles.confirmMsg}>{t('confirmRemoveAccountMsg')}</Text>
                    <CustomButton onPress={removeAccount} text={t('confirmRemove')} isLoading={isRemoving} />
                    <CustomButton onPress={() => confirmSheetRef.current?.close()} text={t('cancel')} type={'secondary'} />
                </BottomSheetView>
            </CustomBottomSheet>
        </Layout>
    );
};

export default AccountScreen;

const styles = StyleSheet.create({
    content: {
        flex: 1,
        gap: 14,
        paddingHorizontal: 20,
    },
    title: {
        fontSize: 32,
        fontFamily: Fonts.Marker,
        color: Colors.dirtyWhite,
    },
    card: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 16,
        padding: 16,
        borderRadius: 16,
        borderWidth: 1,
        borderColor: Colors.borderGrey,
        backgroundColor: Colors.cardGrey,
    },
    cardText: {
        flex: 1,
        gap: 2,
    },
    label: {
        fontSize: 14,
        fontFamily: Fonts.regular,
        color: Colors.mutedText,
    },
    email: {
        fontSize: 18,
        fontFamily: Fonts.regular,
        color: Colors.dirtyWhite,
    },
    spacer: {
        flex: 1,
    },
    sheet: {
        paddingBottom: 50,
        paddingHorizontal: 10,
    },
    confirmMsg: {
        ...baseText,
        textAlign: 'center',
        marginVertical: 10,
    },
});
