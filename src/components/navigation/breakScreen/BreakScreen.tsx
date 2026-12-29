import {useEffect} from 'react';
import {Text, useWindowDimensions, View} from 'react-native';
import Svg, {Circle} from 'react-native-svg';
import Animated, {cancelAnimation, Easing, useAnimatedProps, useSharedValue, withTiming} from 'react-native-reanimated';
import {useTranslation} from 'react-i18next';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import Layout from '../../common/layout/Layout';
import CustomButton from '../../common/cuctomBtn/CustomButton';
import CircleBtn from '../../common/CircleBtn/CircleBtn';
import CustomIcon from '../../common/customIcon/CustomIcon';
import {IconFontEnum} from '../../../constants/interfaces';
import {Colors} from '../../../constants/Colors';
import {useAppNavigation} from '../../../constants/NavigationInterface';
import {useAppDispatch} from '../../../store';
import {addBreakTime, clearBreak, getBreakMsLeft, pauseBreak, resumeBreak} from '../../../store/currentTrainingSlice';
import {BREAK_EXTRA_TIME, useBreakTimer} from '../../../hooks/useBreakTimer';
import {styles, TIMER_SIZE} from './Style';

const STROKE_WIDTH = 12;
const RADIUS = (TIMER_SIZE - STROKE_WIDTH) / 2;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;
const CENTER = TIMER_SIZE / 2;

const AnimatedCircle = Animated.createAnimatedComponent(Circle);

const BreakScreen = () => {
    const {t} = useTranslation();
    const insets = useSafeAreaInsets();
    const {height} = useWindowDimensions();
    const navigation = useAppNavigation<'BreakScreen'>();
    const dispatch = useAppDispatch();

    const endBreak = () => {
        if (!navigation.isFocused()) return;
        dispatch(clearBreak());
        navigation.goBack();
    };

    const {currentBreak, formattedTime, isPaused} = useBreakTimer(endBreak);

    const progress = useSharedValue(0);
    const animatedProps = useAnimatedProps(() => ({
        strokeDashoffset: CIRCUMFERENCE * (1 - progress.value),
    }));

    useEffect(() => {
        if (!currentBreak) return;
        const msLeft = getBreakMsLeft(currentBreak);
        cancelAnimation(progress);
        progress.value = Math.max(0, 1 - msLeft / (currentBreak.duration * 1000));
        if (currentBreak.pausedMsLeft === null) {
            progress.value = withTiming(1, {duration: msLeft, easing: Easing.linear});
        }
        return () => cancelAnimation(progress);
    }, [currentBreak, progress]);

    return (
        <Layout hasBackArrow bgImageType="break" onGoBack={endBreak}>
            <CustomButton onPress={endBreak} text={t('skip')} type="text" style={{...styles.skipBtn, top: insets.top + 12}} />

            <View style={[styles.timerContainer, {marginTop: Math.min(400, height * 0.45)}]}>
                <Svg width={TIMER_SIZE} height={TIMER_SIZE}>
                    <Circle cx={CENTER} cy={CENTER} r={RADIUS} stroke="#1C1C1C" strokeWidth={STROKE_WIDTH} fill={Colors.bgGrey} />
                    <AnimatedCircle
                        cx={CENTER}
                        cy={CENTER}
                        r={RADIUS}
                        stroke={Colors.pink}
                        strokeWidth={STROKE_WIDTH}
                        strokeLinecap="round"
                        fill="none"
                        strokeDasharray={CIRCUMFERENCE}
                        animatedProps={animatedProps}
                        rotation="-90"
                        origin={`${CENTER}, ${CENTER}`}
                    />
                </Svg>
                <View style={styles.timerContent}>
                    <Text style={styles.timer}>{formattedTime}</Text>
                    <Text style={styles.timerSubtitle}>{t('break')}</Text>
                </View>
            </View>

            <Text style={styles.motivation}>{t('breakMotivation')}</Text>

            <View style={[styles.buttons, {paddingBottom: insets.bottom + 24}]}>
                <CircleBtn
                    size={88}
                    bgColor="#252626"
                    icon={<CustomIcon name="pause" font={IconFontEnum.Ionicons} size={38} />}
                    onPress={isPaused ? undefined : () => dispatch(pauseBreak())}
                    customStyle={isPaused && styles.disabledBtn}
                    accessibilityLabel={t('pause')}
                />
                <CircleBtn
                    size={88}
                    text={`+${BREAK_EXTRA_TIME}s`}
                    textSize={24}
                    onPress={() => dispatch(addBreakTime(BREAK_EXTRA_TIME))}
                    accessibilityLabel={t('addBreakTime')}
                />
                <CircleBtn
                    size={88}
                    bgColor="#252626"
                    icon={<CustomIcon name="play" font={IconFontEnum.Ionicons} size={38} style={styles.playIcon} />}
                    onPress={isPaused ? () => dispatch(resumeBreak()) : undefined}
                    customStyle={!isPaused && styles.disabledBtn}
                    accessibilityLabel={t('resume')}
                />
            </View>
        </Layout>
    );
};

export default BreakScreen;
