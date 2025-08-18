import {useNavigation} from '@react-navigation/native';
import {useWebView} from './use-web-view';
import Logger from '../utils/logger';
import {checkIfNativeNavigation} from '../utils/helper';
// ============================
// CONSTANTS
// ============================

/** Hook identifier for logging */
const HOOK_TAG = 'useNavigate';

// ============================
// TYPES
// ============================

/** Navigation route structure */
interface NavigationRoute {
  name: string;
  params?: any;
  key?: string;
}

/**
 * Navigation Hook
 *
 * A comprehensive navigation utility hook that provides:
 * - 🧭 Standard navigation with route and params
 * - 🌐 Web navigation with native route mapping
 * - 🔄 Navigation reset functionality
 * - 🏗️ Nested route parameter building
 * - 📊 Comprehensive logging for debugging
 * - 🎯 TypeScript support with detailed types
 * - 🚀 Performance optimizations
 */
export const useNavigate = () => {
  // ============================
  // HOOKS
  // ============================
  const navigation = useNavigation<any>();
  const {navigateToWebUrl, setCurrentWebViewRef} = useWebView();

  // ============================
  // HELPER FUNCTIONS
  // ============================

  /**
   * Recursively builds a navigation route object for deeply nested navigators.
   * This flattens `screen` to string values as expected by React Navigation.
   *
   * @param routes - An array of route names in nesting order (e.g., ['Drawer', 'DrawerStack', 'SectionPage'])
   * @param finalParams - Params to be passed to the final screen in the chain
   * @returns A NavigationRoute object that can be used with `navigation.navigate(...)`
   */

  // ============================
  // NAVIGATION FUNCTIONS
  // ============================

  /**
   * Navigate to a route with optional parameters
   */
  const navigate = (route: string | string[], params?: any) => {
    try {
      setCurrentWebViewRef('');

      Logger.info(HOOK_TAG, 'Navigation initiated', {
        route,
        hasParams: !!params,
        isArray: Array.isArray(route),
      });

      let pageRoute: NavigationRoute;

      if (Array.isArray(route)) {
        pageRoute = buildNestedParams(route, params);
      } else {
        pageRoute = {
          name: route,
          params: params,
        };
      }
      Logger.info(HOOK_TAG, 'Navigation route', {
        pageRoute,
      });

      Logger.debug(HOOK_TAG, 'Executing navigation', {
        routeName: pageRoute.name,
        hasParams: !!pageRoute.params,
      });

      navigation.navigate(pageRoute.name, pageRoute.params);
    } catch (error) {
      Logger.error(HOOK_TAG, 'Navigation error', {
        error,
      });
    }
  };

  /**
   * Navigate to web URL or native route if mapped
   */
  const navigateToWeb = (url: string) => {
    if (url.includes('http')) {
      const parsedURL = new URL(url);
      url = parsedURL.pathname + parsedURL.search;
    }

    const nativeRoute = checkIfNativeNavigation(url);

    Logger.info(HOOK_TAG, 'Web navigation initiated', {
      url,
      hasNativeMapping: !!nativeRoute,
    });

    if (nativeRoute) {
      Logger.debug(HOOK_TAG, 'Using native route mapping', {
        url,
        nativePath: nativeRoute.navigationPath,
        clearStack: nativeRoute.clearStack,
      });
      if (nativeRoute.clearStack) {
        navigationReset(nativeRoute.navigationPath as string[], {
          pageValue: url,
        });
      } else {
        navigate(nativeRoute.navigationPath as string[], {
          pageValue: url,
        });
      }
    } else {
      Logger.debug(HOOK_TAG, 'Using web navigation fallback', {url});
      navigateToWebUrl?.(url);
    }
  };

  /**
   * Reset navigation stack to a specific route
   */
  const navigationReset = (route: string | string[], params?: any) => {
    Logger.info(HOOK_TAG, 'Navigation reset initiated', {
      route,
      hasParams: !!params,
      isArray: Array.isArray(route),
    });
    setCurrentWebViewRef('');

    let pageRoute: NavigationRoute;

    if (Array.isArray(route)) {
      pageRoute = buildNestedParams(route, params);
    } else {
      pageRoute = {
        name: route,
        params: params,
      };
    }

    Logger.debug(HOOK_TAG, 'Executing navigation reset', {
      routeName: pageRoute.name,
      hasParams: !!pageRoute.params,
    });

    navigation.reset({
      index: 0,
      routes: [{name: pageRoute.name, params: pageRoute.params}],
    });
  };

  // ============================
  // RETURN
  // ============================

  return {
    navigate,
    navigateToWeb,
    navigationReset,
  };
};
const buildNestedParams = (
  routes: string[],
  finalParams: Record<string, any> = {},
  addUniqueKey = false,
): NavigationRoute => {
  Logger.debug(HOOK_TAG, 'Building nested params', {
    routes,
    routesLength: routes.length,
    hasFinalParams: Object.keys(finalParams).length > 0,
    addUniqueKey,
  });

  if (routes.length === 0) {
    Logger.error(HOOK_TAG, 'No routes provided for nested params');
    throw new Error('At least one route must be provided');
  }

  if (routes.length === 1) {
    const route: NavigationRoute = {
      name: routes[0],
      params: finalParams,
      ...(addUniqueKey ? {key: `route-${routes[0]}-${Date.now()}`} : {}),
    };

    Logger.debug(HOOK_TAG, 'Single route resolved', {
      routeName: routes[0],
      hasParams: Object.keys(finalParams).length > 0,
      addUniqueKey,
      finalRoute: route,
    });

    return route;
  }

  const [current, ...rest] = routes;

  Logger.debug(HOOK_TAG, 'Processing nested route level', {
    currentRoute: current,
    remainingRoutes: rest,
    remainingCount: rest.length,
  });

  const child = buildNestedParams(rest, finalParams, addUniqueKey);

  const nestedRoute: NavigationRoute = {
    name: current,
    params: {
      screen: child.name,
      params: child.params,
      key: child.key,
    },
  };

  Logger.debug(HOOK_TAG, 'Nested route level built', {
    parentRoute: current,
    childRoute: child.name,
    hasChildParams: !!child.params,
    nestedRoute,
  });

  return nestedRoute;
};
