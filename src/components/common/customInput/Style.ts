import {StyleSheet} from 'react-native';
import {Colors} from '../../../constants/Colors';
import {Fonts} from '../../../constants/Fonts';

export const Styles = (size: 'small' | 'default' = 'default') => {
    const isSmall = size === 'small';

    return StyleSheet.create({
        wrapper: {
            width: '100%',
            height: isSmall ? 52 : 60,
            flexDirection: 'row',
            alignItems: 'center',
            gap: 14,
            paddingHorizontal: isSmall ? 10 : 18,
            marginVertical: isSmall ? 0 : 7,
            borderRadius: isSmall ? 12 : 16,
            borderWidth: isSmall ? 0 : 1,
            borderColor: Colors.borderGrey,
            backgroundColor: isSmall ? Colors.fieldGrey : Colors.inputGrey,
            boxShadow: isSmall ? undefined : 'inset 0px 3px 8px 0px rgba(0, 0, 0, 0.5)',
        },
        input: {
            flex: 1,
            height: '100%',
            paddingVertical: 0,
            fontSize: isSmall ? 24 : 17,
            fontFamily: isSmall ? Fonts.bold : Fonts.regular,
            color: Colors.white,
            textAlign: isSmall ? 'center' : 'left',
        },
    });
};
