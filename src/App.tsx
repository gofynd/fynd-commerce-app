import React, {useEffect, useMemo} from 'react';
import {GestureHandlerRootView} from 'react-native-gesture-handler';
import {Provider} from 'react-redux';
import {SafeAreaProvider, SafeAreaView} from 'react-native-safe-area-context';
import {ActivityIndicator, View, Text, StyleSheet} from 'react-native';
import Config from 'react-native-config';
import BootSplash from 'react-native-bootsplash';
// Local imports
import RootRouter from './navigation/routes/root-router';
import {useApplicationContext} from './shared/hooks/use-application-context';
import {FpiProvider} from './shared/providers/fpi-provider';
import {ThemeProvider} from './shared/providers/theme-provider';
import Logger from './shared/utils/logger';
import Toast from 'react-native-toast-message';
import {toastConfig} from './app/config/toast-config';
import {useTranslation} from 'react-i18next';
import {KeyboardProvider} from 'react-native-keyboard-controller';
import {MenuProvider} from 'react-native-popup-menu';
import BackgroundOverlayWrapper from './components/layout/background-overlay/background-overlay';

// Constants
const TAG = 'App';
const LOADING_COLOR = '#0000ff';
const ERROR_COLOR = '#ff0000';
const ERROR_TEXT_COLOR = '#666666';

/**
 * Loading component displayed while the application is initializing
 */
const LoadingIndicator: React.FC = () => {
  const {t} = useTranslation();
  return (
    <View style={styles.successContainer}>
      <ActivityIndicator size="large" color={LOADING_COLOR} />
      <Text style={styles.initText}>{t('resource.app.intializing')}</Text>
    </View>
  );
};

/**
 * Error component displayed when application initialization fails
 */
const ErrorIndicator: React.FC<{error: string}> = ({error}) => {
  const {t} = useTranslation();
  return (
    <View style={styles.errorContainer}>
      <Text style={styles.errorTitle}>
        {t('resource.app.intializing_error')}
      </Text>
      <Text style={styles.errorMessage}>{error}</Text>
    </View>
  );
};

/**
 * Main application component that handles initialization and provider setup
 *
 * This component:
 * - Initializes the FPI client with configuration from environment variables
 * - Shows loading state during initialization
 * - Displays error state if initialization fails
 * - Sets up all necessary providers (Redux, FPI, Theme)
 * - Renders the main navigation router
 */

const App: React.FC = () => {
  Logger.info(TAG, 'Starting application initialization');

  // Initialize application context with configuration from environment variables
  const {fpi, error, isLoading, store} = useApplicationContext({
    applicationID: Config.APPLICATION_ID,
    applicationToken: Config.APPLICATION_TOKEN,
    domain: Config.DOMAIN,
  });

  useEffect(() => {
    if (!isLoading) {
      BootSplash.hide();
    }
  }, [isLoading]);

  // Memoize the main app content to prevent unnecessary re-renders
  const mainAppContent = useMemo(
    () => (
      <SafeAreaProvider>
        <GestureHandlerRootView style={styles.container}>
          <KeyboardProvider>
            <SafeAreaView
              style={styles.container}
              edges={['top', 'left', 'right']}>
              {store ? (
                <Provider store={store}>
                  <FpiProvider fpiClient={fpi}>
                    <ThemeProvider>
                      <MenuProvider>
                        <BackgroundOverlayWrapper>
                          <RootRouter />
                        </BackgroundOverlayWrapper>
                      </MenuProvider>
                      <Toast config={toastConfig} />
                    </ThemeProvider>
                  </FpiProvider>
                </Provider>
              ) : null}
            </SafeAreaView>
          </KeyboardProvider>
        </GestureHandlerRootView>
      </SafeAreaProvider>
    ),
    [store, fpi],
  );

  // Log initialization status
  React.useEffect(() => {
    if (isLoading) {
      Logger.debug(TAG, 'Application is still loading');
    } else if (error) {
      Logger.error(TAG, 'Application initialization failed', {error});
    } else if (fpi) {
      Logger.info(TAG, 'Application initialized successfully');
    }
  }, [isLoading, error, fpi]);

  // Show loading indicator while initializing
  if (isLoading || !store) {
    Logger.debug(TAG, 'Rendering loading indicator');
    return <LoadingIndicator />;
  }

  // Show error if FPI client failed to initialize
  if (error) {
    Logger.error(TAG, 'Rendering error indicator', {error});
    return <ErrorIndicator error={error} />;
  }

  // Render main application
  Logger.debug(TAG, 'Rendering main application');
  return mainAppContent;
};

export default App;

// Styles
const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  successContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  initText: {
    marginTop: 16,
    fontSize: 16,
    color: '#333333',
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  errorTitle: {
    color: ERROR_COLOR,
    textAlign: 'center',
    marginBottom: 16,
    fontSize: 18,
    fontWeight: 'bold',
  },
  errorMessage: {
    textAlign: 'center',
    color: ERROR_TEXT_COLOR,
    fontSize: 14,
    lineHeight: 20,
  },
});
