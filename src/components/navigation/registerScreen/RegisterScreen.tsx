import {useTranslation} from 'react-i18next';
import {useAppDispatch} from '../../../store';
import {useEffect, useRef, useState} from 'react';
import {IconFontEnum, ILottiePowerButtonRef} from '../../../constants/interfaces';
import {IUserLoginState} from '../../../interfaces/userInterface';
import {setUser} from '../../../store/userSlice';
import {fetchTrainingPlans} from '../../../api/TrainingShedule';
import {configureGoogleSignIn, handleGoogleLogin, handleRegisterAsync} from '../../../api/Auth';
import Layout from '../../common/layout/Layout';
import {View} from 'react-native';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import CustomInput from '../../common/customInput/CustomInput';
import LottiePowerButton from '../../common/lottiePowerButton/LottiePowerButton';
import CustomButton from '../../common/cuctomBtn/CustomButton';
import Separator from '../../common/separator/Separator';
import {styles} from './Style';
import ClawTitle from '../../common/clawTitle/ClawTitle';
import {useRegistrationForm} from './hooks/useRegistrationForm';
import RegisterFormValidator from './components/RegisterFormValidator';
import LayoutScroll from '../../common/layoutScroll/LayoutScroll';
import EnergyBlocks from './components/elements/EnergyBlock';
import {Toast} from 'toastify-react-native';

const RegisterScreen = () => {
    const {t} = useTranslation();
    const insets = useSafeAreaInsets();
    const dispatch = useAppDispatch();
    const [userEmail, setUserEmail] = useState<string>('');
    const [userPassword, setUserPassword] = useState<string>('');
    const [userRepeatedPassword, setUserRepeatedPassword] = useState<string>('');
    const [isGoogleLoading, setGoogleLoading] = useState<boolean>(false);
    const powerBtnRef = useRef<ILottiePowerButtonRef>(null);

    const formValidator = useRegistrationForm(userEmail, userPassword, userRepeatedPassword);
    const validationItems = [
        {key: 'email', isValid: formValidator.isEmailValid, text: t('emailValid')},
        {key: 'minLen', isValid: formValidator.hasMinLength, text: t('passwordMinLen')},
        {key: 'number', isValid: formValidator.hasNumber, text: t('passwordHasNumber')},
        {key: 'special', isValid: formValidator.hasSpecialChar, text: t('passwordHasSpecialLetter')},
        {key: 'uppercase', isValid: formValidator.hasUppercase, text: t('passwordHasUppercase')},
        {key: 'same', isValid: formValidator.isPasswordSame, text: t('passwordsAreTheSame')},
    ];
    const setUserData = (res: IUserLoginState) => {
        dispatch(setUser(res));
        dispatch(fetchTrainingPlans());
    };

    const onRegister = async () => {
        const isFormValid = validationItems.every(validator => validator.isValid === true);
        if (!isFormValid) {
            Toast.show({
                type: 'info',
                text1: t('invalidForm'),
            });
            powerBtnRef.current.resetAnimation();
            return;
        }
        handleRegisterAsync(userEmail, userPassword).then(res => {
            if (!res) {
                powerBtnRef.current?.resetAnimation();
                return;
            }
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

    const activeCount = validationItems.filter(item => item.isValid).length;

    useEffect(() => {
        configureGoogleSignIn();
    }, []);
    return (
        <Layout hasBackArrow={true} bgImageType={'left-bottom'}>
            <LayoutScroll type={'keyboard-aware'}>
                <View style={[styles.container, {paddingTop: insets.top + 56}]}>
                    <ClawTitle text={'BeastMode'} type={'heading'} style={styles.title} />
                    <CustomInput
                        value={userEmail}
                        onChangeText={setUserEmail}
                        placeholder={t('email')}
                        iconName={'mail'}
                        iconFont={IconFontEnum.Feather}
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
                        iconFont={IconFontEnum.Feather}
                        textContentType="password"
                        autoComplete="password"
                        secureTextEntry
                        importantForAutofill={'yes'}
                    />
                    <CustomInput
                        value={userRepeatedPassword}
                        onChangeText={setUserRepeatedPassword}
                        placeholder={t('repeatPassword')}
                        iconName={'lock'}
                        iconFont={IconFontEnum.Feather}
                        textContentType="password"
                        autoComplete="password"
                        secureTextEntry
                        importantForAutofill={'yes'}
                    />

                    <View style={styles.validatorCard}>
                        <EnergyBlocks total={validationItems.length} activeCount={activeCount} />
                        <View style={styles.validators}>
                            {validationItems.map(item => (
                                <RegisterFormValidator key={item.key} isValid={item.isValid} text={item.text} />
                            ))}
                        </View>
                    </View>

                    <LottiePowerButton onPress={onRegister} ref={powerBtnRef} style={styles.powerBtn} />
                    <Separator text={t('or')} />
                    <CustomButton onPress={onGoogleLogin} text={t('continueWithGoogle')} type="google" isLoading={isGoogleLoading} />
                </View>
            </LayoutScroll>
        </Layout>
    );
};

export default RegisterScreen;
