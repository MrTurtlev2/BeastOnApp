import {ActivityIndicator, Animated, Pressable, Text, View} from 'react-native';
import LottieView from 'lottie-react-native';
import {styles} from './Style';
import {forwardRef, useImperativeHandle, useRef} from 'react';
import {LinearGradient} from 'expo-linear-gradient';
import {Colors} from '../../../constants/Colors';
import {ILottiePowerButton, ILottiePowerButtonRef} from '../../../constants/interfaces';

const LottiePowerButton = forwardRef<ILottiePowerButtonRef, ILottiePowerButton>(({onPress, style, isLoading = false}, ref) => {
    const animation = useRef<LottieView>(null);
    const borderColorAnim = useRef(new Animated.Value(0)).current;
    const isAnimating = useRef(false);

    const onButtonPress = () => {
        if (isAnimating.current) return;
        isAnimating.current = true;
        animation.current?.play();
        Animated.timing(borderColorAnim, {
            toValue: 1,
            duration: 400,
            useNativeDriver: false,
        }).start();
    };

    const onAnimationFinish = (isCancelled: boolean) => {
        if (!isAnimating.current) return;
        isAnimating.current = false;
        if (!isCancelled) onPress();
    };

    useImperativeHandle(ref, () => ({
        resetAnimation: () => {
            Animated.timing(borderColorAnim, {
                toValue: 0,
                duration: 400,
                useNativeDriver: false,
            }).start(() => animation.current?.reset());
        },
    }));

    const animatedBackgroundColor = borderColorAnim.interpolate({
        inputRange: [0, 1],
        outputRange: ['#3D3D3D', Colors.pink],
    });

    return (
        <View style={[styles.wrapper, style]}>
            {/* Animacja wystaje daleko poza przycisk, więc nie może przechwytywać dotyku sąsiednich elementów */}
            <View style={styles.lottieWrapper} pointerEvents="none">
                {/*@ts-ignore*/}
                <LottieView
                    ref={animation}
                    style={styles.lottieView}
                    source={require('../../../assets/lottie/power-effect.json')}
                    progress={0}
                    autoPlay={false}
                    loop={false}
                    onAnimationFinish={onAnimationFinish}
                />
            </View>
            <Pressable onPress={onButtonPress} style={styles.btn}>
                <Animated.View style={[styles.btnBorder, {backgroundColor: animatedBackgroundColor}]}>
                    <LinearGradient colors={['#2F2F2F', '#101010']} style={styles.btnGradientOuter}>
                        <LinearGradient colors={['#101010', '#2F2F2F']} style={styles.btnGradient}>
                            {!isLoading ? (
                                <Text style={styles.btnText}>ON</Text>
                            ) : (
                                <ActivityIndicator size={'large'} color={Colors.white} />
                            )}
                        </LinearGradient>
                    </LinearGradient>
                </Animated.View>
            </Pressable>
        </View>
    );
});

export default LottiePowerButton;
