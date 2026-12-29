import {Pressable, Text, View} from 'react-native';
import {styles} from './Style';

interface ISegmentedControl<T extends string> {
    options: {value: T; label: string}[];
    value: T;
    onChange: (value: T) => void;
}

const SegmentedControl = <T extends string>({options, value, onChange}: ISegmentedControl<T>) => (
    <View style={styles.main}>
        {options.map(option => {
            const isSelected = option.value === value;
            return (
                <Pressable
                    key={option.value}
                    onPress={() => onChange(option.value)}
                    accessibilityRole="button"
                    accessibilityState={{selected: isSelected}}
                    style={[styles.option, isSelected && styles.selectedOption]}>
                    <Text style={[styles.text, isSelected && styles.selectedText]}>{option.label}</Text>
                </Pressable>
            );
        })}
    </View>
);

export default SegmentedControl;
