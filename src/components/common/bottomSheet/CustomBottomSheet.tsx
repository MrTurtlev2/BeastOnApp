import {ReactNode, useCallback} from 'react';
import {StyleSheet, View} from 'react-native';
import BottomSheet, {BottomSheetBackgroundProps} from '@gorhom/bottom-sheet';
import {Colors} from '../../../constants/Colors';
import CustomBackdrop from './CustomBackdrop';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import ClawMarksSvg from '../../../assets/images/svg/common/ClawMarksSvg';

interface ICustomBottomSheet {
    children: ReactNode;
    ref: any;
    snapPoints?: number[] | string[];
}

const renderBackground = ({style}: BottomSheetBackgroundProps) => (
    <View style={[style, styles.background]}>
        <View pointerEvents="none" style={styles.clawBackground}>
            <ClawMarksSvg size={370} />
        </View>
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
        borderTopLeftRadius: 16,
        borderTopRightRadius: 16,
        overflow: 'hidden',
    },
    clawBackground: {
        position: 'absolute',
        width: 500,
        height: 500,
        top: -100,
        left: -100,
        opacity: 0.3,
    },
    handleIndicator: {
        backgroundColor: '#666',
        width: 40,
        marginBottom: 30,
    },
});
