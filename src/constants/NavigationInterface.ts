import {IExercise, ITrainingPlan} from './interfaces';
import {NavigatorScreenParams} from '@react-navigation/native';
import {StackNavigationProp} from '@react-navigation/stack';
import {DrawerNavigationProp} from '@react-navigation/drawer';
import {RouteProp} from '@react-navigation/core';
import {useNavigation as useNativeNavigation} from '@react-navigation/native';

export type AuthStackParamList = {
    Login: undefined;
    Register: undefined;
};

export type HomeStackParamList = {
    HomeMain: undefined;
    AddPlanScreen: {
        selectedDay: number;
        existingPlan?: ITrainingPlan;
    };
    ExerciseScreen: {
        exercise: IExercise;
        completedSets?: number;
    };
    BreakScreen: {
        exercise: IExercise;
        duration?: number;
        setIndex: number;
        totalSets: number;
        isLastSet: boolean;
        endsAt?: number;
    };
};

export type MainDrawerParamList = {
    Home: NavigatorScreenParams<HomeStackParamList> | undefined;
    Settings: undefined;
    Account: undefined;
};

export type RootStackParamList = {
    AppRoot: NavigatorScreenParams<MainDrawerParamList> | undefined;
    Motivation: undefined;
    Auth: NavigatorScreenParams<AuthStackParamList> | undefined;
};

export type INavigationProps = AuthStackParamList & HomeStackParamList & MainDrawerParamList & RootStackParamList;

export type IScreenProps<T extends keyof INavigationProps> = {
    navigation: StackNavigationProp<INavigationProps, T>;
    route: RouteProp<INavigationProps, T>;
};
export const useAppNavigation = <T extends keyof INavigationProps>() => {
    return useNativeNavigation<StackNavigationProp<INavigationProps, T>>();
};

export const useDrawerNavigation = <T extends keyof MainDrawerParamList = keyof MainDrawerParamList>() => {
    return useNativeNavigation<DrawerNavigationProp<MainDrawerParamList, T>>();
};
