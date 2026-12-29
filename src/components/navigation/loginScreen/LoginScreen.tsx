import {useTranslation} from 'react-i18next';
import Layout from '../../common/layout/Layout';
import {View} from 'react-native';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import LayoutScroll from '../../common/layoutScroll/LayoutScroll';
import CustomButton from '../../common/cuctomBtn/CustomButton';
import CustomInput from '../../common/customInput/CustomInput';
import {configureGoogleSignIn, handleGoogleLogin, handleLoginAsync} from '../../../api/Auth';
import {setUser} from '../../../store/userSlice';
import {useAppDispatch} from '../../../store';
import {useEffect, useRef, useState} from 'react';
import {IconFontEnum, ILottiePowerButtonRef} from '../../../constants/interfaces';
import LottiePowerButton from '../../common/lottiePowerButton/LottiePowerButton';
import ClawTitle from '../../common/clawTitle/ClawTitle';
import {IUserLoginState} from '../../../interfaces/userInterface';
import Separator from '../../common/separator/Separator';
import CircleBtn from '../../common/CircleBtn/CircleBtn';
import CustomIcon from '../../common/customIcon/CustomIcon';
import {Colors} from '../../../constants/Colors';
import {useAppNavigation} from '../../../constants/NavigationInterface';
import {style} from './Style';
import {fetchTrainingPlans} from '../../../api/TrainingShedule';
import {Toast} from 'toastify-react-native';

export default function LoginScreen() {
    const {t} = useTranslation();
    const insets = useSafeAreaInsets();
    const navigation = useAppNavigation<'Login'>();
    const dispatch = useAppDispatch();
    const [userLogin, setUserLogin] = useState<string>('');
    const [userPassword, setUserPassword] = useState<string>('');
    const [isLoginLoading, setLoginLoading] = useState<boolean>(false);
    const [isGoogleLoading, setGoogleLoading] = useState<boolean>(false);
    const powerBtnRef = useRef<ILottiePowerButtonRef>(null);

    const setUserData = async (res: IUserLoginState) => {
        dispatch(setUser(res));
        try {
            await dispatch(fetchTrainingPlans()).unwrap();
        } catch (error) {
            Toast.show({
                type: 'error',
                text1: error,
            });
        }
    };

    const onLogin = async () => {
        if (isLoginLoading) return;
        setLoginLoading(true);
        handleLoginAsync(userLogin, userPassword).then(res => {
            console.log(res);
            setLoginLoading(false);
            powerBtnRef.current?.resetAnimation();
            if (!res) return;
            setUserData(res);
        });
    };
    const onGoogleLogin = async () => {
        if (isGoogleLoading) return;
        setGoogleLoading(true);
        handleGoogleLogin().then(res => {
            setGoogleLoading(false);
            if (!res) return;
            setUserData(res);
        });
    };

    useEffect(() => {
        configureGoogleSignIn();
    }, []);

    return (
        <Layout bgImageType={'left-bottom'}>
            <LayoutScroll type={'keyboard-aware'}>
                <View style={[style.container, {paddingTop: insets.top + 40}]}>
                    <ClawTitle text={'BeastMode'} type={'heading'} style={style.title} />
                    <CustomInput
                        value={userLogin}
                        onChangeText={setUserLogin}
                        placeholder={t('email')}
                        iconName={'email'}
                        iconFont={IconFontEnum.MaterialIcons}
                        textContentType="username"
                        autoComplete="username"
                        keyboardType="email-address"
                        importantForAutofill={'yes'}
                    />
                    <CustomInput
                        value={userPassword}
                        onChangeText={setUserPassword}
                        placeholder={t('password')}
                        iconName={'lock'}
                        iconFont={IconFontEnum.MaterialIcons}
                        textContentType="password"
                        autoComplete="password"
                        secureTextEntry
                        importantForAutofill={'yes'}
                    />
                    <LottiePowerButton onPress={onLogin} ref={powerBtnRef} isLoading={isLoginLoading} style={style.powerBtn} />
                    <Separator text={t('loginBy')} />
                    <CircleBtn
                        onPress={onGoogleLogin}
                        icon={<CustomIcon name="google" font={IconFontEnum.FontAwesome} size={30} color={Colors.white} />}
                        size={68}
                        bgColor={Colors.cardGrey}
                        borderColor={Colors.borderGrey}
                        isLoading={isGoogleLoading}
                        accessibilityLabel={`${t('loginBy')} Google`}
                    />
                    <CustomButton onPress={() => navigation.navigate('Register')} text={t('register')} type="text" />
                </View>
            </LayoutScroll>
        </Layout>
    );
}
