import {ReactNode, useRef, useState} from 'react';
import {StyleSheet, Text, View} from 'react-native';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import Layout from '../common/layout/Layout';
import LayoutScroll from '../common/layoutScroll/LayoutScroll';
import CustomButton from '../common/cuctomBtn/CustomButton';
import CustomBottomSheet from '../common/bottomSheet/CustomBottomSheet';
import BottomSheetContent from '../common/bottomSheet/BottomSheetContent';
import BottomSheet from '@gorhom/bottom-sheet';
import CustomInput from '../common/customInput/CustomInput';
import CustomIcon from '../common/customIcon/CustomIcon';
import CircleBtn from '../common/CircleBtn/CircleBtn';
import ClawTitle from '../common/clawTitle/ClawTitle';
import LottiePowerButton from '../common/lottiePowerButton/LottiePowerButton';
import Separator from '../common/separator/Separator';
import EnergyBlocks from './registerScreen/components/elements/EnergyBlock';
import RegisterFormValidator from './registerScreen/components/RegisterFormValidator';
import SetEditorRow from './addPlanScreen/elements/SetEditorRow';
import SetValueStepper from './exerciseScreen/elements/SetValueStepper';
import TrainingStats from './exerciseScreen/elements/TrainingStats';
import LiquidProgress from './exerciseScreen/elements/LiquidProgress';
import BurgerBtn from '../common/burgerBtn/BurgerBtn';
import SegmentedControl from '../common/segmentedControl/SegmentedControl';
import ExerciseBar from './homeScreen/elements/ExerciseBar/ExerciseBar';
import CustomWeekPicker from './homeScreen/elements/CustomWeekPicker/CustomWeekPicker';
import {useWeekDays} from '../../hooks/useWeekDays';
import {IconFontEnum} from '../../constants/interfaces';
import {Colors} from '../../constants/Colors';
import {Fonts} from '../../constants/Fonts';

const Section = ({title, children}: {title: string; children: ReactNode}) => (
    <View style={styles.section}>
        <Text style={styles.sectionTitle}>{title}</Text>
        {children}
    </View>
);

const ComponentsLibraryScreen = () => {
    const insets = useSafeAreaInsets();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [smallValue, setSmallValue] = useState('');
    const [weight, setWeight] = useState(60);
    const [segment, setSegment] = useState('a');
    const [selectedDay, setSelectedDay] = useState(1);
    const {weekDays} = useWeekDays();
    const sheetRef = useRef<BottomSheet>(null);

    return (
        <Layout hasBurger bgImageType="none">
            <LayoutScroll type="keyboard-aware">
                <View style={{paddingTop: insets.top + 80}}>
                    <Section title="CustomButton">
                        <CustomButton onPress={() => null} text="primary" />
                        <CustomButton onPress={() => null} text="primary" isLoading />
                        <CustomButton onPress={() => null} text="primary disabled" disabled />
                        <CustomButton onPress={() => null} text="secondary" type="secondary" />
                        <CustomButton onPress={() => null} text="secondary-add" type="secondary-add" />
                        <CustomButton onPress={() => null} text="secondary-remove" type="secondary-remove" />
                        <CustomButton onPress={() => null} text="special-claw" type="special-claw" />
                        <CustomButton onPress={() => null} text="special-timer" type="special-timer" />
                        <CustomButton onPress={() => null} text="text" type="text" />
                        <CustomButton onPress={() => null} text="google" type="google" />
                    </Section>

                    <Section title="CustomBottomSheet">
                        <CustomButton onPress={() => sheetRef.current?.expand()} text="otwórz" type="secondary" />
                    </Section>

                    <Section title="CustomInput">
                        <CustomInput
                            value={email}
                            onChangeText={setEmail}
                            placeholder="z ikoną"
                            iconName="mail"
                            iconFont={IconFontEnum.Feather}
                        />
                        <CustomInput
                            value={password}
                            onChangeText={setPassword}
                            placeholder="secureTextEntry"
                            iconName="lock"
                            iconFont={IconFontEnum.Feather}
                            secureTextEntry
                        />
                        <CustomInput value={email} onChangeText={setEmail} placeholder="bez ikony" />
                        <CustomInput value={smallValue} onChangeText={setSmallValue} placeholder="small" size="small" />
                    </Section>

                    <Section title="CircleBtn">
                        <View style={styles.row}>
                            <CircleBtn onPress={() => null} text="OK" />
                            <CircleBtn onPress={() => null} text="+30s" textSize={18} size={64} />
                            <CircleBtn
                                onPress={() => null}
                                icon={<CustomIcon name="plus" font={IconFontEnum.Entypo} size={28} />}
                                bgColor={Colors.borderGrey}
                                size={52}
                            />
                        </View>
                    </Section>

                    <Section title="BurgerBtn">
                        <BurgerBtn onPress={() => null} accessibilityLabel="menu" />
                    </Section>

                    <Section title="SegmentedControl">
                        <SegmentedControl
                            options={[
                                {value: 'a', label: 'Opcja A'},
                                {value: 'b', label: 'Opcja B'},
                            ]}
                            value={segment}
                            onChange={setSegment}
                        />
                    </Section>

                    <Section title="CustomWeekPicker">
                        <CustomWeekPicker
                            weekDays={weekDays}
                            selectedDays={[selectedDay]}
                            onSelectDay={setSelectedDay}
                            plannedDays={[1, 3]}
                            occupiedDays={[5]}
                        />
                    </Section>

                    <Section title="ExerciseBar">
                        <ExerciseBar
                            exercise={{uuid: '1', name: 'Wyciskanie leżąc', sets: [{weight: 60, repetitions: 8}]}}
                            index={1}
                            onPress={() => null}
                        />
                    </Section>

                    <Section title="LottiePowerButton">
                        <LottiePowerButton onPress={() => null} style={styles.powerBtn} />
                    </Section>

                    <Section title="ClawTitle">
                        <ClawTitle text="heading" type="heading" style={{height: 130}} />
                        <ClawTitle text="regular" style={{height: 80}} />
                    </Section>

                    <Section title="Separator">
                        <Separator text="tekst" />
                    </Section>

                    <Section title="EnergyBlocks">
                        <EnergyBlocks total={6} activeCount={3} />
                    </Section>

                    <Section title="RegisterFormValidator">
                        <View style={styles.row}>
                            <RegisterFormValidator isValid text="spełniony" />
                            <RegisterFormValidator isValid={false} text="niespełniony" />
                        </View>
                    </Section>

                    <Section title="SetEditorRow">
                        <SetEditorRow
                            index={1}
                            weight={smallValue}
                            repetitions="8"
                            onChange={(_, value) => setSmallValue(value)}
                            onDelete={() => null}
                        />
                    </Section>

                    <Section title="SetValueStepper">
                        <SetValueStepper label="kg" value={weight} step={2.5} min={0} onChange={setWeight} />
                    </Section>

                    <Section title="TrainingStats">
                        <TrainingStats
                            stats={[
                                {label: 'serie', value: 3},
                                {label: 'powtórzenia', value: 24},
                                {label: 'kg łącznie', value: 1440},
                            ]}
                        />
                    </Section>

                    <Section title="LiquidProgress">
                        <LiquidProgress percent={33} size={200} />
                    </Section>
                </View>
            </LayoutScroll>
            <CustomBottomSheet ref={sheetRef}>
                <BottomSheetContent message="BottomSheetContent">
                    <CustomButton onPress={() => sheetRef.current?.close()} text="primary" />
                    <CustomButton onPress={() => sheetRef.current?.close()} text="secondary-remove" type="secondary-remove" />
                </BottomSheetContent>
            </CustomBottomSheet>
        </Layout>
    );
};
export default ComponentsLibraryScreen;

const styles = StyleSheet.create({
    section: {
        marginBottom: 32,
    },
    sectionTitle: {
        marginBottom: 8,
        fontSize: 14,
        fontFamily: Fonts.bold,
        color: Colors.mutedText,
    },
    row: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    powerBtn: {
        alignSelf: 'center',
        marginVertical: 40,
    },
});
