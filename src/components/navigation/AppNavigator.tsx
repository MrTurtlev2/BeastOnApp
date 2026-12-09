import {createDrawerNavigator} from '@react-navigation/drawer';
import {NavigationContainer, Theme} from '@react-navigation/native';
import {createStackNavigator} from '@react-navigation/stack';
import {useSelector} from 'react-redux';
import {useEffect} from 'react';
import notifee, {EventType} from '@notifee/react-native';
import {RootState} from '../../store';
import HomeScreen from './homeScreen/HomeScreen';
import CustomDrawer from './CustomDrawer';
import RegisterScreen from './registerScreen/RegisterScreen';
import MotivationScreen from './motivationScreen/MotivationScreen';
import LoginScreen from './loginScreen/LoginScreen';
import {
    navigateToBreakFromNotification,
    navigateToExerciseFromNotification,
    navigationRef,
    processPendingNotificationNavigation,
} from './RootNavigation';
import {Colors} from '../../constants/Colors';
import AddPlanScreen from './addPlanScreen/AddPlanScreen';
import ExerciseScreen from './exerciseScreen/ExerciseScreen';
import BreakScreen from './breakScreen/BreakScreen';
import AccountScreen from './AccountScreen';
import {AuthStackParamList, HomeStackParamList, MainDrawerParamList, RootStackParamList} from '../../constants/NavigationInterface';
import ComponentsLibraryScreen from './ComponentsLibraryScreen';
import {Fonts} from '../../constants/Fonts';

const Drawer = createDrawerNavigator<MainDrawerParamList>();
const AuthStack = createStackNavigator<AuthStackParamList>();
const RootStack = createStackNavigator<RootStackParamList>();

const AuthNavigator = () => {
    return (
        <AuthStack.Navigator screenOptions={{headerShown: false}} id="AuthStack">
            <AuthStack.Screen name="Login" component={LoginScreen} />
            <AuthStack.Screen name="Register" component={RegisterScreen} />
        </AuthStack.Navigator>
    );
};

const HomeStack = createStackNavigator<HomeStackParamList>();

const defaultTheme: Theme = {
    dark: true,
    fonts: {
        regular: {
            fontFamily: Fonts.regular,
            fontWeight: 'normal',
        },
        medium: {
            fontFamily: Fonts.regular,
            fontWeight: 'normal',
        },
        bold: {
            fontFamily: Fonts.bold,
            fontWeight: 'normal',
        },
        heavy: {
            fontFamily: Fonts.bold,
            fontWeight: 'normal',
        },
    },
    colors: {
        background: Colors.bgGrey,
        primary: '',
        card: '',
        text: Colors.white,
        border: '',
        notification: '',
    },
};

const HomeStackNavigator = () => {
    return (
        <HomeStack.Navigator screenOptions={{headerShown: false}} id={'HomeStackNavigator'}>
            <HomeStack.Screen name="HomeMain" component={HomeScreen} options={{headerShown: false}} />
            <HomeStack.Screen name="AddPlanScreen" component={AddPlanScreen} />
            <HomeStack.Screen name="ExerciseScreen" component={ExerciseScreen} options={{detachPreviousScreen: false}} />
            <HomeStack.Screen name="BreakScreen" component={BreakScreen} />
        </HomeStack.Navigator>
    );
};

const MainNavigator = () => {
    return (
        <Drawer.Navigator
            id={'AppRoot'}
            drawerContent={props => <CustomDrawer {...props} />}
            screenOptions={{
                headerShown: false,
                drawerType: 'front',
                drawerPosition: 'right',
                overlayColor: '#313131C2',
                drawerStyle: {
                    flex: 1,
                    width: 350,
                    paddingRight: 20,
                    backgroundColor: 'transparent',
                },
            }}>
            <Drawer.Screen name="Home" component={HomeStackNavigator} />
            <Drawer.Screen name="Settings" component={AccountScreen} />
            <Drawer.Screen name="Account" component={AccountScreen} />
            {__DEV__ && <Drawer.Screen name="ComponentLibrary" component={ComponentsLibraryScreen} />}
        </Drawer.Navigator>
    );
};

const RootAppNavigator = () => {
    const isUserLoggedIn = useSelector((state: RootState) => state.user.isLoggedIn);

    return (
        <RootStack.Navigator
            id="RootStack"
            initialRouteName={isUserLoggedIn ? 'Motivation' : 'Auth'}
            screenOptions={{headerShown: false}}
            key={isUserLoggedIn ? 'authenticated' : 'unauthenticated'}>
            {isUserLoggedIn ? (
                <>
                    <RootStack.Screen name="Motivation" component={MotivationScreen} />
                    <RootStack.Screen name="AppRoot" component={MainNavigator} />
                </>
            ) : (
                <RootStack.Screen name="Auth" component={AuthNavigator} />
            )}
        </RootStack.Navigator>
    );
};

export default function AppNavigator() {
    useEffect(() => {
        const unsubscribe = notifee.onForegroundEvent(({type, detail}) => {
            if (type === EventType.PRESS && detail.notification?.data?.destination === 'ExerciseScreen') {
                // @ts-ignore
                navigateToExerciseFromNotification(detail.notification.data);
            }
            if (type === EventType.PRESS && detail.notification?.data?.destination === 'BreakScreen') {
                // @ts-ignore
                navigateToBreakFromNotification(detail.notification.data);
            }
        });

        notifee.getInitialNotification().then(initialNotification => {
            if (initialNotification?.notification.data?.destination === 'ExerciseScreen') {
                // @ts-ignore
                navigateToExerciseFromNotification(initialNotification.notification.data);
            }
            if (initialNotification?.notification.data?.destination === 'BreakScreen') {
                // @ts-ignore
                navigateToBreakFromNotification(initialNotification.notification.data);
            }
        });

        return unsubscribe;
    }, []);

    return (
        <NavigationContainer ref={navigationRef} theme={defaultTheme} onReady={processPendingNotificationNavigation}>
            <RootAppNavigator />
        </NavigationContainer>
    );
}
