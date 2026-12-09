import {StyleSheet} from 'react-native';
import {Fonts} from '../../../constants/Fonts';
import {Colors} from '../../../constants/Colors';

export const style = StyleSheet.create({
    seriesSeparator: {
        color: Colors.lightGrey,
        fontFamily: Fonts.Marker,
        fontSize: 40,
        paddingHorizontal: 1,
        marginHorizontal: -6,
        position: 'relative',
        zIndex: 1,
        marginBottom: 5,
    },
    editorDeleteBtn: {
        backgroundColor: Colors.lightGrey,
        padding: 10,
        borderRadius: 50,
        height: 50,
        width: 50,
        alignItems: 'center',
        justifyContent: 'center',
        position: 'absolute',
        right: -25,
        top: -20,
        zIndex: 1,
    },
    renderSetMain: {
        flexDirection: 'row',
        marginBottom: 10,
        alignItems: 'center',
        marginRight: 15,
    },
    editorButtons: {
        paddingHorizontal: 20,
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingBottom: 30,
    },
    exercisesHeaderBar: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginVertical: 14,
    },
    exercisesHeaderText: {
        color: Colors.dirtyWhite,
        fontSize: 25,
        fontFamily: Fonts.bold,
    },
    editPill: {
        borderRadius: 50,
        backgroundColor: '#1C1C1C',
        height: 52,
        width: 52,
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: 1,
        borderColor: '#292929',
    },
});
