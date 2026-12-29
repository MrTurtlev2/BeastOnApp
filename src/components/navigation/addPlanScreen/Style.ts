import {StyleSheet} from 'react-native';
import {Fonts} from '../../../constants/Fonts';
import {Colors} from '../../../constants/Colors';

export const style = StyleSheet.create({
    page: {
        flex: 1,
    },
    listContent: {
        flexGrow: 1,
        gap: 14,
        paddingHorizontal: 20,
        paddingBottom: 14,
    },
    header: {
        gap: 14,
    },
    title: {
        fontSize: 32,
        fontFamily: Fonts.Marker,
        color: Colors.dirtyWhite,
    },
    field: {
        gap: 6,
    },
    label: {
        fontSize: 14,
        fontFamily: Fonts.regular,
        color: Colors.mutedText,
    },
    nameInput: {
        marginVertical: 0,
    },
    hint: {
        fontSize: 12,
        fontFamily: Fonts.regular,
        color: Colors.lightGrey,
    },
    exercisesHeaderBar: {
        minHeight: 48,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    editBtn: {
        width: 48,
        height: 48,
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: 14,
        backgroundColor: Colors.cardGrey,
    },
    empty: {
        alignItems: 'center',
        gap: 6,
        paddingTop: 14,
    },
    emptyTitle: {
        fontSize: 24,
        fontFamily: Fonts.Marker,
        color: Colors.dirtyWhite,
    },
    emptySubtitle: {
        marginBottom: 14,
        fontSize: 16,
        fontFamily: Fonts.regular,
        color: Colors.mutedText,
    },
    setsHeader: {
        flexDirection: 'row',
        gap: 12,
        paddingLeft: 53,
        paddingRight: 69,
        marginBottom: -8,
    },
    setsHeaderText: {
        flex: 1,
        fontSize: 13,
        fontFamily: Fonts.regular,
        color: Colors.mutedText,
        textAlign: 'center',
    },
    footer: {
        paddingHorizontal: 20,
    },
});
