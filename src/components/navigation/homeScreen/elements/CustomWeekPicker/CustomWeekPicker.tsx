import {memo} from 'react';
import {Text, TouchableOpacity, View} from 'react-native';
import Animated from 'react-native-reanimated';

import {styles} from './Style';
import StripedOverlay from '../../../../../assets/images/svg/common/StripedOverlay';
import type {IWeekDay} from '../../../../../hooks/useWeekDays';

interface ICustomWeekPicker {
    weekDays: IWeekDay[];
    selectedDays: number[];
    onSelectDay: (day: number) => void;
    occupiedDays?: number[];
    plannedDays?: number[];
}

const selectionTransition = {transitionProperty: 'opacity', transitionDuration: 200} as const;

const CustomWeekPicker = ({weekDays, selectedDays, onSelectDay, occupiedDays, plannedDays}: ICustomWeekPicker) => {
    return (
        <View style={styles.container}>
            {weekDays.map(item => {
                const isSelected = selectedDays.includes(item.dayOfWeek);
                const isOccupied = occupiedDays?.includes(item.dayOfWeek);
                const isPlanned = plannedDays?.includes(item.dayOfWeek);
                return (
                    <TouchableOpacity
                        key={item.dayOfWeek}
                        onPress={() => onSelectDay(item.dayOfWeek)}
                        accessibilityRole="button"
                        accessibilityLabel={item.dayName}
                        accessibilityState={{selected: isSelected}}
                        style={styles.day}>
                        <Animated.View style={[styles.selectedBackground, selectionTransition, {opacity: isSelected ? 1 : 0}]} />
                        {isOccupied && <StripedOverlay />}
                        <Text style={styles.dayText}>{item.day}</Text>
                        <View style={[styles.dot, isPlanned && styles.plannedDot, isPlanned && isSelected && styles.selectedDot]} />
                    </TouchableOpacity>
                );
            })}
        </View>
    );
};

export default memo(CustomWeekPicker);
