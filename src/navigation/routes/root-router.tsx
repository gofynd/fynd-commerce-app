import React, {useState, useEffect} from 'react';
import {NavigationContainer} from '@react-navigation/native';
import {createNativeStackNavigator} from '@react-navigation/native-stack';

// Local imports
import RegisterPage from '../../pages/register';
import {useFpi} from '../../shared/hooks/use-fpi';
import Logger from '../../shared/utils/logger';
import {RootStackParamList} from '../types/root-router.type';
import {ROUTES} from '../../app/constants/route-keys';
import forgotPassword from '../../pages/forgot-password';
import LoginPage from '../../pages/login/login';

import {WebViewProvider} from '../../shared/providers/web-view-provider';
import {
  navigationRef,
  useNavigationTracker,
} from '../../shared/hooks/use-navigation-tracker';
import StackNavigator from './stack-router';
// Constants
const TAG = 'RootRouter';

const Stack = createNativeStackNavigator<RootStackParamList>();

/**
 * Root Router component that manages the main navigation structure
 *
 * This component:
 * - Manages the initial route based on authentication state
 * - Provides FPI client to global window object for debugging
 * - Handles navigation between Login and Home screens
 * - Logs navigation state changes and FPI availability
 *
 * @returns {React.JSX.Element} The navigation container with stack navigator
 *
 * @example
 * ```tsx
 * <RootRouter />
 * ```
 */
export default function RootRouter(): React.JSX.Element {
  Logger.debug(TAG, 'Initializing Root Router');

  // State to determine initial route based on authentication
  const [initialRoute, setInitialRoute] = useState<
    keyof RootStackParamList | ''
  >('');

  // Get FPI client from context
  const {fpi} = useFpi();

  // Log FPI availability
  useEffect(() => {
    Logger.debug(TAG, 'FPI client status updated', {
      hasFpi: !!fpi,
      initialRoute,
    });
  }, [fpi, initialRoute]);

  // Determine initial route based on FPI client availability
  useEffect(() => {
    Logger.info(TAG, 'FPI client available, setting initial route to Home');
    setInitialRoute(ROUTES.HOME);
  }, []);

  // Expose FPI client to window for debugging purposes
  useEffect(() => {
    if (fpi) {
      // @ts-ignore - window is accessible but TypeScript doesn't know it
      window.fpi = fpi;
      Logger.debug(TAG, 'FPI client exposed to window for debugging');
    }
  }, [fpi]);

  // Navigation screen options
  const screenOptions = {
    headerShown: false,
  };

  Logger.debug(TAG, 'Rendering Root Router', {
    initialRoute,
    hasFpi: !!fpi,
    routes: Object.values(ROUTES),
  });

  useNavigationTracker();

  if (!initialRoute) {
    return <></>;
  }

  return (
    <NavigationContainer ref={navigationRef}>
      <WebViewProvider>
        <Stack.Navigator
          initialRouteName={initialRoute}
          screenOptions={screenOptions}>
          <Stack.Screen name={ROUTES.REGISTER} component={RegisterPage} />
          <Stack.Screen name={ROUTES.LOGIN} component={LoginPage} />
          <Stack.Screen name={ROUTES.HOME} component={StackNavigator} />
          <Stack.Screen
            name={ROUTES.FORGOT_PASSWORD}
            component={forgotPassword}
          />
        </Stack.Navigator>
      </WebViewProvider>
    </NavigationContainer>
  );
}
