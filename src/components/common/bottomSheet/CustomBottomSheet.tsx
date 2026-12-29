import {ReactNode, useCallback} from 'react';
import {StyleSheet, View} from 'react-native';
import BottomSheet, {BottomSheetBackgroundProps} from '@gorhom/bottom-sheet';
import {Colors} from '../../../constants/Colors';
import CustomBackdrop from './CustomBackdrop';
import {useSafeAreaInsets} from 'react-native-safe-area-context';

interface ICustomBottomSheet {
    children: ReactNode;
    ref: any;
    snapPoints?: number[] | string[];
}

const renderBackground = ({style}: BottomSheetBackgroundProps) => <View style={[style, styles.background]} />;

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
        borderTopWidth: 1,
        borderColor: Colors.borderGrey,
    },
    handleIndicator: {
        backgroundColor: '#55555C',
        width: 44,
        height: 5,
        marginBottom: 8,
    },
});
