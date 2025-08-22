import CookieManager from '@react-native-cookies/cookies';

import {
  WebViewMessageEvent,
  WebViewNavigation,
} from 'react-native-webview/lib/WebViewTypes';
import {ROUTES} from '../../app/constants/route-keys';
import {useWebView} from './use-web-view';
import {useNavigate} from './use-navigate';
import {useFpi} from './use-fpi';
import {checkIfNativeNavigation} from '../utils/helper';
import {USER_DATA_QUERY} from '../../graphql/queries/user.query';
import {useDispatch} from 'react-redux';
import Logger from '../utils/logger';
import Share from 'react-native-share';
/**
 * Constants for WebView event names
 * These events are sent from the WebView to the native app
 */
const WEB_VIEW_EVENTS = {
  LOGOUT: 'user.logout',
  CAN_GO_BACK: 'canGoBack',
  SHARE: 'share',
};

const TAG = 'useWebViewEventHandler';

/**
 * Custom hook to handle WebView events and navigation
 * Manages communication between WebView and native app
 * Handles logout, navigation events, and back button state
 */
export const useWebViewEventHandler = () => {
  const {navigationReset, navigate} = useNavigate();
  const {updateCurrentPath, setCanGoBack, currentWebViewRef} = useWebView();
  const {fpi} = useFpi();
  const dispatch = useDispatch();

  /**
   * Handles user logout from WebView
   * Clears all cookies, resets user data, and navigates to login screen
   */
  const handleLogout = async () => {
    Logger.info(TAG, 'Handling logout event from WebView');

    try {
      // Clear all cookies from WebView
      Logger.debug(TAG, 'Clearing all cookies');
      await CookieManager.clearAll();

      // Fetch user data to update state
      Logger.debug(TAG, 'Fetching user data for state update');
      const userData = await fpi.executeGQL(USER_DATA_QUERY, {});

      // Update Redux state with logged out user data
      Logger.debug(TAG, 'Dispatching logout action to Redux');
      dispatch({
        type: 'auth/setUserData',
        payload: {
          ...userData?.data,
          isUserLogin: false,
          user_exists: false,
        },
      });

      // Reset WebView state
      Logger.debug(TAG, 'Resetting WebView state');
      updateCurrentPath?.('/');
      setCanGoBack?.(false);

      // Navigate to login screen
      Logger.info(TAG, 'Navigating to login screen');
      navigationReset(ROUTES.LOGIN as never);

      Logger.info(TAG, 'Logout completed successfully');
    } catch (error) {
      Logger.error(TAG, 'Error during logout:', error);
      throw error;
    }
  };

  const handleShare = (data: any) => {
    Logger.info(TAG, 'Handling share event');
    Share.open({
      title: data.title,
      message: data.message,
      url: data.url,
    })
      .then(res => {
        Logger.info(TAG, 'Share event result:', res);
      })
      .catch(err => {
        err && Logger.error(TAG, 'Share event error:', err);
      });
  };

  /**
   * Handles navigation events from WebView
   * Checks if navigation should be handled natively or within WebView
   * @param e - WebView navigation event containing URL and navigation details
   */
  const navigationEventHandler = (e: WebViewNavigation) => {
    Logger.debug(TAG, 'Navigation event received:', {
      url: e.url,
      navigationType: e.navigationType,
    });

    try {
      const url = e.url;

      // Check if this navigation should be handled natively
      Logger.debug(TAG, 'Checking for native navigation');
      const nativeNav = checkIfNativeNavigation(url);

      if (nativeNav) {
        Logger.info(TAG, 'Native navigation detected:', {
          navigationPath: nativeNav.navigationPath,
          clearStack: nativeNav.clearStack,
          params: nativeNav.params,
        });

        // Stop WebView loading to prevent navigation
        Logger.debug(TAG, 'Stopping WebView loading');
        currentWebViewRef?.current?.stopLoading();

        if (nativeNav.clearStack) {
          // Clear navigation stack and navigate
          Logger.debug(TAG, 'Clearing navigation stack');
          navigationReset(nativeNav.navigationPath, {
            ...(nativeNav.params || {}),
          });
        } else {
          // Navigate normally with page value
          Logger.debug(TAG, 'Navigating with page value');
          navigate(nativeNav.navigationPath, {
            ...(nativeNav.params || {}),
            pageValue: url,
          });
        }

        Logger.debug(TAG, 'Returning false to prevent WebView navigation');
        return false; // Prevent WebView from navigating
      } else {
        // Update WebView context with current path
        Logger.debug(TAG, `Updating current path to: ${url}`);
        updateCurrentPath?.(url);
        Logger.debug(
          TAG,
          'No native navigation detected, allowing WebView navigation',
        );
      }
    } catch (err) {
      Logger.error(TAG, 'Error in navigation event handler:', err);
    } finally {
      // Reset WebView navigation flag
      Logger.debug(TAG, 'Resetting webview_navigation flag');
      fpi.custom.setValue('webview_navigation', false);
    }
  };

  /**
   * Main event handler for WebView messages
   * Parses JSON messages from WebView and routes to appropriate handlers
   * @param event - WebView message event containing data from JavaScript
   */
  const handler = (event: WebViewMessageEvent) => {
    Logger.debug(TAG, 'WebView message received:', {
      data: event.nativeEvent.data,
    });

    try {
      // Parse JSON message from WebView
      const eventPayload: {eventName: string; eventData: any} = JSON.parse(
        event.nativeEvent.data,
      );

      Logger.debug(TAG, 'Parsed event payload:', {
        eventName: eventPayload.eventName,
        eventData: eventPayload.eventData,
      });

      // Route to appropriate handler based on event name
      switch (eventPayload.eventName) {
        case WEB_VIEW_EVENTS.LOGOUT:
          Logger.info(TAG, 'Handling logout event');
          return handleLogout();

        case WEB_VIEW_EVENTS.CAN_GO_BACK:
          Logger.debug(TAG, 'Updating canGoBack state:', {
            canGoBack: eventPayload.eventData,
          });
          setCanGoBack?.(eventPayload.eventData);
          return;

        case WEB_VIEW_EVENTS.SHARE:
          Logger.info(TAG, 'Handling share event');
          return handleShare(eventPayload.eventData);

        default:
          Logger.warn(TAG, 'Unknown event received:', {
            eventName: eventPayload.eventName,
          });
          return;
      }
    } catch (error) {
      Logger.error(TAG, 'Error parsing WebView message:', {
        error,
        data: event.nativeEvent.data,
      });
      Logger.warn(TAG, 'Invalid message from WebView:', event.nativeEvent.data);
    }
  };

  return {
    webEventHandler: handler,
    navigationEventHandler,
  };
};
