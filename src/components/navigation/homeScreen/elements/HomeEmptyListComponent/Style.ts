import {StyleSheet} from 'react-native';
import {Fonts} from '../../../../../constants/Fonts';
import {Colors} from '../../../../../constants/Colors';

export const style = StyleSheet.create({
    container: {
        flex: 1,
    },
    messageWrapper: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 20,
    },
    messageTitle: {
        fontSize: 34,
        fontFamily: Fonts.Marker,
        color: Colors.dirtyWhite,
        textAlign: 'center',
    },
    messageSubtitle: {
        fontSize: 16,
        fontFamily: Fonts.regular,
        color: Colors.mutedText,
        marginTop: 6,
        textAlign: 'center',
    },
    cardsWrapper: {
        gap: 14,
    },
    card: {
        width: '100%',
        flexDirection: 'row',
        alignItems: 'center',
        gap: 16,
        backgroundColor: Colors.cardRed,
        borderWidth: 1,
        borderColor: Colors.borderRed,
        borderRadius: 16,
        paddingVertical: 20,
        paddingHorizontal: 16,
    },
    cardTextContainer: {
        flex: 1,
        gap: 4,
    },
    cardTitle: {
        fontSize: 19,
        fontFamily: Fonts.bold,
        color: Colors.white,
    },
    cardSubtitle: {
        fontSize: 14,
        lineHeight: 19,
        fontFamily: Fonts.regular,
        color: '#E8C9CF',
    },

    emptyPlansCard: {
        width: '100%',
        alignItems: 'center',
        backgroundColor: '#1E1E1E',
        borderWidth: 1,
        borderColor: '#333333',
        borderRadius: 18,
        paddingVertical: 28,
        paddingHorizontal: 22,
    },
    emptyDocIconWrapper: {
        width: 54,
        height: 58,
        marginBottom: 16,
        justifyContent: 'center',
    },
    emptyDocIcon: {
        width: 42,
        height: 52,
        borderRadius: 8,
        borderWidth: 3.5,
        borderColor: '#C83E58',
        paddingTop: 11,
        paddingHorizontal: 7,
        gap: 6,
    },
    emptyDocLine: {
        height: 3.5,
        borderRadius: 2,
        backgroundColor: '#C83E58',
        width: '100%',
    },
    emptyDocLineShort: {
        width: '65%',
    },
    emptyDocPlusBadge: {
        position: 'absolute',
        right: 0,
        bottom: 0,
        width: 24,
        height: 24,
        borderRadius: 12,
        backgroundColor: '#C83E58',
        borderWidth: 2.5,
        borderColor: '#1E1E1E',
        alignItems: 'center',
        justifyContent: 'center',
    },
    emptyDocPlusText: {
        color: '#1E1E1E',
        fontSize: 16,
        lineHeight: 18,
        fontFamily: `${Fonts.bold}`,
    },
    emptyPlansTitle: {
        fontSize: 21,
        lineHeight: 28,
        fontFamily: `${Fonts.regular}`,
        color: '#A5A5A5',
        textAlign: 'center',
        marginBottom: 10,
    },
    emptyPlansSubtitle: {
        fontSize: 15,
        lineHeight: 22,
        fontStyle: 'italic',
        fontFamily: `${Fonts.regular}`,
        color: '#7A7A7A',
        textAlign: 'center',
    },
});
