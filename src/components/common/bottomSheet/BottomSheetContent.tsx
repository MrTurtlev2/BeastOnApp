import {ReactNode} from 'react';
import {StyleSheet, Text} from 'react-native';
import {BottomSheetView} from '@gorhom/bottom-sheet';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {baseText} from '../../../constants/GlobalStyles';

interface IBottomSheetContent {
    children: ReactNode;
    message?: string;
}

const BottomSheetContent = ({children, message}: IBottomSheetContent) => {
    const insets = useSafeAreaInsets();

    return (
        <BottomSheetView style={[styles.main, {paddingBottom: insets.bottom + 22}]}>
            {!!message && <Text style={styles.message}>{message}</Text>}
            {children}
        </BottomSheetView>
    );
};

export default BottomSheetContent;

const styles = StyleSheet.create({
    main: {
        paddingTop: 42,
        paddingHorizontal: 20,
    },
    message: {
        ...baseText,
        textAlign: 'center',
        marginBottom: 14,
    },
});
