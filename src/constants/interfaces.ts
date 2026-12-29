import type {SlideDirection} from '../helpers/animations';
import {KeyboardTypeOptions, StyleProp, TextInputProps, TextStyle, ViewStyle} from 'react-native';

export enum IconFontEnum {
    Feather = 'Feather',
    FontAwesome = 'FontAwesome',
    Ionicons = 'Ionicons',
    MaterialIcons = 'MaterialIcons',
    Octicons = 'Octicons',
    Entypo = 'Entypo',
    MaterialCommunityIcons = 'MaterialCommunityIcons',
    FontAwesome5 = 'FontAwesome5',
    AntDesign = 'AntDesign',
    SimpleLineIcons = 'SimpleLineIcons',
}

export interface ICustomIcon {
    name: string;
    font: IconFontEnum;
    color?: string;
    size?: number;
    style?: StyleProp<TextStyle>;
}

export interface ICustomInput extends TextInputProps {
    onChangeText: (value: string) => void;
    value: string;
    keyboardType?: KeyboardTypeOptions;
    placeholder?: string;
    iconName?: ICustomIcon['name'];
    iconSize?: ICustomIcon['size'];
    iconFont?: IconFontEnum;
    iconColor?: ICustomIcon['color'];
    containerStyle?: StyleProp<ViewStyle>;
    size?: 'small' | 'default';
}

export type IExerciseSet = {
    weight: number;
    repetitions: number;
};

export type IExercise = {
    uuid: string;
    name: string;
    sets: IExerciseSet[];
};

export interface ITrainingPlan {
    uuid: string;
    name: string;
    exercises: IExercise[];
    daysOfWeek: number[];
    lastModified: number;
}

export interface ITrainingPlansState {
    trainingPlans: ITrainingPlan[];
    loading: boolean;
    error: string | null;
}

export interface IHomeEmptyListComponent {
    onCreatePlan: () => void;
    onAssignPlan: () => void;
    hasNoPlansAtAll: boolean;
    isToday: boolean;
    slideDirection: SlideDirection;
}

export interface ILottiePowerButtonRef {
    resetAnimation: () => void;
}

export interface ILottiePowerButton {
    onPress: () => void;
    style?: StyleProp<ViewStyle>;
    isLoading?: boolean;
}

export interface ICircleBtn {
    customStyle?: StyleProp<any>;
    icon?: any;
    text?: string;
    onPress?: () => void;
    isLoading?: boolean;
    textColor?: string;
    bgColor?: string;
    size?: number;
    textSize?: number;
    accessibilityLabel?: string;
}
