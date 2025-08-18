import React, {
  createContext,
  useRef,
  ReactNode,
  useState,
  RefObject,
  useCallback,
} from 'react';
import {WebView} from 'react-native-webview';
import {ROUTES} from '../../app/constants/route-keys';
import {useNavigate} from '../hooks/use-navigate';
import {useApplicationConfig} from '../hooks/use-application-config';
import {useNavigation} from '@react-navigation/native';
import {goBackInWebScript} from '../../helper/web-view-scripts';
import Logger from '../utils/logger';

type WebViewContextType = {
  webViewRef: RefObject<Record<string, RefObject<WebView>>>;
  currentPath: string;
  canGoBack: boolean;
  updateCurrentPath: (path: string) => void;
  setCanGoBack: (val: boolean) => void;
  navigateToWebUrl: (url: string) => void;
  goBackInWebView: () => void;
  setIsFocused: (val: boolean) => void;
  isFocused: boolean;
  registerWebViewRef: (key: string, ref: RefObject<WebView | null>) => void;
  unregisterWebViewRef: (key: string) => void;
  setCurrentWebViewRef: (key: string) => void;
  canGoBackInWebView: () => boolean;
  webviewNavigation: boolean;
  currentWebViewRef: RefObject<WebView | null>;
  pushWebViewRoute: (key: string, path: string) => void;
};

export const WebViewContext = createContext<WebViewContextType>({
  webViewRef: {current: {}},
  currentPath: '',
  canGoBack: false,
  updateCurrentPath: () => {},
  setCanGoBack: () => {},
  navigateToWebUrl: () => {},
  goBackInWebView: () => {},
  setIsFocused: () => {},
  isFocused: false,
  registerWebViewRef: () => {},
  unregisterWebViewRef: () => {},
  setCurrentWebViewRef: () => {},
  canGoBackInWebView: () => false,
  webviewNavigation: false,
  currentWebViewRef: {current: null},
  pushWebViewRoute: () => {},
});

export const WebViewProvider = ({children}: {children: ReactNode}) => {
  const webViewRef = useRef<Record<string, RefObject<WebView>>>({});
  const [currentPath, setCurrentPath] = useState('/');
  const [canGoBack, setCanGoBack] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const {navigate} = useNavigate();
  const {webSiteDomain} = useApplicationConfig();
  const [currentWebViewKey, setCurrentWebViewKey] = useState('');
  const currentWebViewRef = webViewRef.current[currentWebViewKey];
  const webviewRouteStack = useRef<{[key: string]: string[]}>({});
  const navigation = useNavigation();

  const registerWebViewRef = (key: string, ref: RefObject<WebView>) => {
    Logger.info('WebViewProvider', `Registering WebView ref for key: ${key}`);
    webViewRef.current[key] = ref;
    Logger.debug(
      'WebViewProvider',
      'WebView refs after registration:',
      Object.keys(webViewRef.current),
    );
  };

  const pushWebViewRoute = (key: string, path: string) => {
    Logger.debug(
      'WebViewProvider',
      `Pushing route for key: ${key}, path: ${path}`,
    );
    const currentRoute = webviewRouteStack.current[key];
    if (currentRoute) {
      if (currentRoute[currentRoute.length - 1] === path) {
        Logger.debug(
          'WebViewProvider',
          `Route already exists at top of stack for key: ${key}`,
        );
        return;
      }
      currentRoute.push(path);
      Logger.debug('WebViewProvider', `Route stack for ${key}:`, currentRoute);
    } else {
      webviewRouteStack.current[key] = [path];
      Logger.debug(
        'WebViewProvider',
        `Created new route stack for key: ${key}`,
        [path],
      );
    }
    handleUpdateCanGoBack();
    Logger.debug(
      'WebViewProvider',
      'Complete webviewRouteStack:',
      webviewRouteStack.current,
    );
  };

  const unregisterWebViewRef = (key: string) => {
    Logger.info('WebViewProvider', `Unregistering WebView ref for key: ${key}`);
    delete webViewRef.current[key];
    delete webviewRouteStack.current[key];
    Logger.debug(
      'WebViewProvider',
      'WebView refs after unregistration:',
      Object.keys(webViewRef.current),
    );
  };

  const setCurrentWebViewRef = (key: string) => {
    Logger.info(
      'WebViewProvider',
      `Setting current WebView ref to key: ${key}`,
    );
    setCurrentWebViewKey(key);
    Logger.debug('WebViewProvider', `Current WebView key updated to: ${key}`);
  };

  const navigateToWebUrl = (path: string) => {
    Logger.info('WebViewProvider', `Navigating to Web URL: ${path}`);
    Logger.debug(
      'WebViewProvider',
      `Navigation state - isFocused: ${isFocused}, hasCurrentRef: ${!!currentWebViewRef?.current}`,
    );

    if (!isFocused || !currentWebViewRef?.current) {
      Logger.info(
        'WebViewProvider',
        'WebView not focused or no ref, navigating to WebView screen',
      );
      const fullUrl = 'https://' + webSiteDomain + path;
      Logger.debug('WebViewProvider', `Full URL: ${fullUrl}`);
      navigate([ROUTES.WEB_VIEW], {
        initialUrl: fullUrl,
      });
      return;
    }

    Logger.info(
      'WebViewProvider',
      'Injecting JavaScript to navigate within WebView',
    );
    currentWebViewRef?.current?.injectJavaScript(`
      window.history.pushState({}, '', '${path}');
      window.dispatchEvent(new Event('popstate'));
      true;
    `);
  };

  const goBackInWebView = () => {
    Logger.info(
      'WebViewProvider',
      `Attempting to go back in WebView, canGoBack: ${canGoBack}`,
    );
    if (canGoBack && currentWebViewRef?.current) {
      Logger.info('WebViewProvider', 'Executing goBackInWebScript');
      currentWebViewRef?.current?.injectJavaScript(goBackInWebScript());
      webviewRouteStack.current[currentWebViewKey]?.pop();
      setCanGoBack(webviewRouteStack.current[currentWebViewKey]?.length > 1);
    } else if (navigation.canGoBack()) {
      Logger.info(
        'WebViewProvider',
        'WebView cannot go back, using navigation.goBack()',
      );
      navigation.goBack();
    } else {
      Logger.warn('WebViewProvider', 'Cannot go back in WebView or navigation');
    }
  };

  const canGoBackInWebView = () => {
    const routeStackLength =
      webviewRouteStack.current[currentWebViewKey]?.length || 0;
    const canGoBackInNav = navigation.canGoBack();
    const result = routeStackLength > 1 || canGoBackInNav;

    Logger.debug('WebViewProvider', 'canGoBackInWebView check:', {
      routeStackLength,
      canGoBackInNav,
      result,
      currentWebViewKey,
    });

    return result;
  };

  const updateCurrentPath = (path: string) => {
    Logger.info('WebViewProvider', `Updating current path to: ${path}`);
    setCurrentPath(path);
    pushWebViewRoute(currentWebViewKey, path);
  };

  const handleSetCanGoBack = (val: boolean) => {
    Logger.debug('WebViewProvider', `Setting canGoBack to: ${val}`);
    setCanGoBack(val);
  };

  const handleSetIsFocused = (val: boolean) => {
    Logger.debug('WebViewProvider', `Setting isFocused to: ${val}`);
    setIsFocused(val);
  };

  const handleUpdateCanGoBack = useCallback(() => {
    Logger.debug('WebViewProvider', 'Updating canGoBack', {
      currentWebViewKey,
      webviewRouteStack: webviewRouteStack.current[currentWebViewKey],
    });
    if (currentWebViewKey) {
      if (webviewRouteStack.current[currentWebViewKey]?.length > 1) {
        setCanGoBack(true);
        return;
      }
    }
    setCanGoBack(false);
  }, [currentWebViewKey, webviewRouteStack]);

  return (
    <WebViewContext.Provider
      value={{
        webViewRef,
        currentPath,
        canGoBack,
        updateCurrentPath,
        setCanGoBack: handleSetCanGoBack,
        navigateToWebUrl,
        goBackInWebView,
        setIsFocused: handleSetIsFocused,
        registerWebViewRef: registerWebViewRef as (
          key: string,
          ref: React.RefObject<WebView<{}> | null>,
        ) => void,
        unregisterWebViewRef,
        setCurrentWebViewRef,
        isFocused,
        canGoBackInWebView,
        currentWebViewRef,
        webviewNavigation: false,
        pushWebViewRoute,
      }}>
      {children}
    </WebViewContext.Provider>
  );
};
