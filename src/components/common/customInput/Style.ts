import {StyleSheet} from 'react-native';
import {Colors} from '../../../constants/Colors';

export const Styles = (size: 'small' | 'default' = 'default') => {
    return StyleSheet.create({
        wrapper: {
            width: '100%',
            flexDirection: 'row',
            alignItems: 'center',
            backgroundColor: Colors.bgGrey,
            borderRadius: 10,
            paddingHorizontal: size === 'small' ? 10 : 20,
            paddingVertical: 8,
            marginVertical: 10,
            boxShadow: `
            inset -2px -5px 4px 0px rgba(26, 26, 26, 1),
            inset 4px 6px 4px 0px rgba(6, 6, 6, 1)
        `,
        },
        icon: {
            marginRight: 12,
            position: 'absolute',
            left: 20,
        },
        input: {
            flex: 1,
            fontSize: 20,
            color: Colors.white,
            paddingLeft: size === 'small' ? 10 : 50,
            textAlign: size === 'small' ? 'center' : 'left',
        },
    });
};
