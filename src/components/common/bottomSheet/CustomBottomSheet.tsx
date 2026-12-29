import {ReactNode, useCallback} from 'react';
import {Image, StyleSheet, View} from 'react-native';
import {LinearGradient} from 'expo-linear-gradient';
import BottomSheet, {BottomSheetBackgroundProps} from '@gorhom/bottom-sheet';
import {Colors} from '../../../constants/Colors';
import CustomBackdrop from './CustomBackdrop';
import MainMonkey from '../../../assets/images/png/layout/top-center-main-monkey.png';
import {useSafeAreaInsets} from 'react-native-safe-area-context';

interface ICustomBottomSheet {
    children: ReactNode;
    ref: any;
    snapPoints?: number[] | string[];
}

const renderBackground = ({style}: BottomSheetBackgroundProps) => (
    <View style={[style, styles.background]}>
        <Image source={MainMonkey} style={styles.monkey} />
        <LinearGradient
            colors={[Colors.bgGrey, `${Colors.bgGrey}00`]}
            locations={[0.2, 0.75]}
            start={{x: 0, y: 0}}
            end={{x: 1, y: 0}}
            style={StyleSheet.absoluteFill}
        />
    </View>
);

const CustomBottomSheet = ({children, ref, snapPoints}: ICustomBottomSheet) => {
    const renderBackdrop = useCallback((props: any) => <CustomBackdrop animatedIndex={props.animatedIndex} />, []);
    const insets = useSafeAreaInsets();

    return (
        <BottomSheet
            ref={ref}
            index={-1}
            snapPoints={snapPoints}
            enableDynamicSizing={!snapPoints}
            topInset={insets.top}
            backdropComponent={renderBackdrop}
            backgroundComponent={renderBackground}
            enablePanDownToClose
            style={styles.sheet}
            handleIndicatorStyle={styles.handleIndicator}>
            {children}
        </BottomSheet>
    );
};

export default CustomBottomSheet;

const styles = StyleSheet.create({
    sheet: {
        zIndex: 10,
    },
    background: {
        backgroundColor: Colors.bgGrey,
        borderTopLeftRadius: 28,
        borderTopRightRadius: 28,
        overflow: 'hidden',
    },
    monkey: {
        position: 'absolute',
        top: -14,
        right: -110,
        width: 420,
        height: 635,
        opacity: 0.7,
    },
    handleIndicator: {
        backgroundColor: '#55555C',
        width: 44,
        height: 5,
        marginBottom: 8,
    },
});
