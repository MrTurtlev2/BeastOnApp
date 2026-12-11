import {memo} from 'react';
import {ScrollView, Text, TouchableOpacity, View} from 'react-native';

import {styles} from './Style';
import StripedOverlay from '../../../../../assets/images/svg/common/StripedOverlay';

const CustomWeekPicker = ({weekDays, selectedDays, onSelectDay, occupiedDays}) => {
    return (
        <View style={styles.container}>
            <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={{paddingHorizontal: 10}}
                overScrollMode={'never'}>
                {weekDays.map(item => {
                    const isSelected = selectedDays.includes(item.dayOfWeek);
                    const isOccupied = occupiedDays ? occupiedDays.includes(item.dayOfWeek) : false;
                    return (
                        <TouchableOpacity key={item.date.toISOString()} onPress={() => onSelectDay(item.dayOfWeek)} style={styles.button}>
                            <View style={[styles.dayContainer, isSelected && styles.selectedDay]}>
                                <Text style={styles.dateText}>{item.dateString}</Text>
                                <Text style={styles.dayText}>{item.day}</Text>
                                {isOccupied && <StripedOverlay />}
                            </View>
                        </TouchableOpacity>
                    );
                })}
            </ScrollView>
        </View>
    );
};

export default memo(CustomWeekPicker);
