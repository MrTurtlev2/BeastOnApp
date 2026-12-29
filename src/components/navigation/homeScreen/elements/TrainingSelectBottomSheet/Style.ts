import {StyleSheet} from 'react-native';
import {Colors} from '../../../../../constants/Colors';
import {Fonts} from '../../../../../constants/Fonts';

export const style = StyleSheet.create({
    main: {
        flex: 1,
        paddingHorizontal: 20,
    },
    title: {
        fontSize: 19,
        fontFamily: Fonts.bold,
        color: Colors.dirtyWhite,
        marginBottom: 12,
    },
    list: {
        flex: 1,
    },
    listContent: {
        gap: 12,
        paddingBottom: 12,
    },
    card: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 14,
        padding: 16,
        borderRadius: 16,
        borderWidth: 1,
        borderColor: Colors.borderGrey,
        backgroundColor: Colors.cardGrey,
    },
    selectedCard: {
        borderColor: Colors.pink,
        backgroundColor: '#2A1A1F',
    },
    radio: {
        width: 24,
        height: 24,
        borderRadius: 12,
        borderWidth: 2,
        borderColor: '#55555C',
    },
    selectedRadio: {
        borderWidth: 7,
        borderColor: Colors.lightPink,
    },
    cardContent: {
        flex: 1,
        gap: 5,
    },
    cardHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'baseline',
        gap: 8,
    },
    planName: {
        flexShrink: 1,
        fontSize: 18,
        fontFamily: Fonts.bold,
        color: Colors.dirtyWhite,
    },
    planInfo: {
        fontSize: 13,
        lineHeight: 18,
        fontFamily: Fonts.regular,
        color: Colors.mutedText,
    },
    emptyText: {
        fontSize: 16,
        fontFamily: Fonts.regular,
        color: Colors.mutedText,
        textAlign: 'center',
        marginTop: 40,
    },
});
