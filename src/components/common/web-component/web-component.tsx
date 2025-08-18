import React, {useState, useEffect, useCallback, useRef} from 'react';
import {WebView} from 'react-native-webview';
import {Container, Loader} from '../../ui';
import {useWebViewEventHandler} from '../../../shared/hooks/use-webview-event-handler';
import {useApplicationConfig} from '../../../shared/hooks/use-application-config';
import Config from 'react-native-config';
import CookieManager from '@react-native-cookies/cookies';
import {FOOTER_CONFIG, HEADER_CONFIG} from '../../../app/config/config';
import {StyleSheet, View, Text, TouchableOpacity} from 'react-native';
import {useWebView} from '../../../shared/hooks/use-web-view';
import {
  nativeNavigation,
  nativeShareScript,
} from '../../../helper/web-view-scripts';
import {useSelector} from 'react-redux';
import {useFpi} from '../../../shared/hooks/use-fpi';
import {usePermission} from '../../../shared/hooks/use-permission';
import {CustomValues} from '../../../app/types/custom-values.type';
import Logger from '../../../shared/utils/logger';

/**
 * Supported permission types for WebComponent
 */
type PermissionType = 'camera' | 'location';

/**
 * Props interface for WebComponent
 * @param initialUrl - Optional initial URL to load in WebView
 * @param injectJs - Array of JavaScript code to inject into WebView
 * @param loadCookies - Whether to load and inject cookies (default: true)
 * @param routeKey - Unique identifier for this WebView instance
 * @param permissions - Array of permissions to request (camera, location)
 */
interface WebComponentProps {
  initialUrl?: string;
  injectJs?: string[];
  loadCookies?: boolean;
  routeKey: string;
  permissions?: PermissionType[];
}

/**
 * WebComponent - A React Native WebView wrapper with enhanced functionality
 *
 * Features:
 * - Cookie injection and management
 * - Permission handling (camera, location)
 * - JavaScript injection
 * - Comprehensive logging for debugging
 * - Error handling and retry mechanisms
 */
export default function WebComponent({
  initialUrl,
  injectJs,
  loadCookies = true,
  routeKey,
  permissions = [],
}: WebComponentProps) {
  // WebView reference for direct manipulation
  const webViewRef = useRef<WebView>(null);

  // Loading states
  const [loading, setLoading] = useState<boolean>(true);
  const [permissionError, setPermissionError] = useState<string | null>(null);
  const [permissionLoading, setPermissionLoading] = useState<boolean>(false);

  // Hooks and external dependencies
  const {registerWebViewRef} = useWebView();
  const {fpi} = useFpi();
  const customValues: CustomValues = useSelector(fpi?.getters?.CUSTOM_VALUE);
  const {webEventHandler, navigationEventHandler} = useWebViewEventHandler();
  const {webSiteDomain} = useApplicationConfig();

  // Cookie management state
  const [cookieScript, setCookieScript] = useState('');
  const [cookieLoading, setCookieLoading] = useState(false);

  // Permission handling
  const {getLocationPermission, getCameraPermission} = usePermission();

  // Track if JavaScript has been injected to prevent duplicate injections
  const hasInjectedJs = useRef(false);

  /**
   * Log component initialization with key configuration details
   * This helps with debugging and monitoring component lifecycle
   */
  useEffect(() => {
    Logger.info('WebComponent', 'Component initialized', {
      routeKey,
      initialUrl,
      webSiteDomain,
      permissions,
      loadCookies,
      hasInjectJs: !!injectJs,
    });
  }, [routeKey, initialUrl, webSiteDomain, permissions, loadCookies, injectJs]);

  /**
   * Handle permission requests for camera and location access
   *
   * This function:
   * - Requests all required permissions concurrently
   * - Handles both granted and denied permissions
   * - Provides detailed logging for debugging
   * - Sets appropriate error states for UI feedback
   */
  const handlePermissionRequest = useCallback(async () => {
    if (permissions.length === 0) {
      Logger.info('WebComponent', 'No permissions required', {routeKey});
      return;
    }

    Logger.info('WebComponent', 'Requesting permissions', {
      routeKey,
      permissions,
    });

    setPermissionLoading(true);
    setPermissionError(null);

    try {
      const permissionResults = await Promise.allSettled(
        permissions.map(async permission => {
          Logger.debug('WebComponent', 'Requesting permission', {
            permission,
            routeKey,
          });
          switch (permission) {
            case 'location':
              return await getLocationPermission();
            case 'camera':
              return await getCameraPermission();
            default:
              return Promise.resolve(false);
          }
        }),
      );

      // Check for both rejected promises and false results (denied permissions)
      const failedPermissions = permissionResults
        .map((result, index) => {
          if (result.status === 'rejected') {
            Logger.error('WebComponent', 'Permission request failed', {
              permission: permissions[index],
              routeKey,
              error: result.reason,
            });
            return permissions[index];
          }
          if (result.status === 'fulfilled' && result.value === false) {
            Logger.warn('WebComponent', 'Permission denied by user', {
              permission: permissions[index],
              routeKey,
            });
            return permissions[index];
          }
          Logger.info('WebComponent', 'Permission granted', {
            permission: permissions[index],
            routeKey,
          });
          return null;
        })
        .filter(Boolean);

      if (failedPermissions.length > 0) {
        const errorMessage = `Permission denied for: ${failedPermissions.join(
          ', ',
        )}. Please grant permissions to continue.`;
        Logger.error('WebComponent', 'Permissions failed', {
          routeKey,
          failedPermissions,
          errorMessage,
        });
        setPermissionError(errorMessage);
      } else {
        Logger.info('WebComponent', 'All permissions granted successfully', {
          routeKey,
          permissions,
        });
      }
    } catch (error) {
      const errorMessage = 'Failed to request permissions. Please try again.';
      Logger.error('WebComponent', 'Permission request error', {
        routeKey,
        permissions,
        error: error instanceof Error ? error.message : String(error),
      });
      setPermissionError(errorMessage);
    } finally {
      setPermissionLoading(false);
    }
  }, [permissions, getLocationPermission, getCameraPermission, routeKey]);

  /**
   * Retry permission request handler
   * Called when user clicks retry button in permission error UI
   */
  const handleRetryPermissions = useCallback(() => {
    Logger.info('WebComponent', 'Retrying permission request', {routeKey});
    handlePermissionRequest();
  }, [handlePermissionRequest, routeKey]);

  /**
   * Inject cookies into WebView for authentication and session management
   *
   * This function:
   * - Retrieves cookies from both domain and Config.DOMAIN
   * - Merges cookies from multiple sources
   * - Injects cookies into Android WebView cookie store
   * - Builds JavaScript code for cookie injection into document
   * - Provides comprehensive logging for debugging
   *
   * @param domain - The domain to inject cookies for
   */
  const injectCookies = useCallback(
    async (domain: string) => {
      try {
        Logger.info('WebComponent', 'Starting cookie injection', {
          routeKey,
          domain,
        });
        setCookieLoading(true);

        // Retrieve cookies from multiple sources and merge them
        const cookies1 = await CookieManager.get('https://' + domain);
        const cookies2 = await CookieManager.get(Config.DOMAIN);
        const cookies = {...cookies1, ...cookies2};

        Logger.debug('WebComponent', 'Retrieved cookies for injection', {
          routeKey,
          domain,
          cookieCount: Object.keys(cookies).length,
          cookies: Object.keys(cookies),
        });

        // Inject cookies into Android WebView cookie store explicitly
        // This ensures cookies are available for all WebView requests
        for (const [name, v] of Object.entries(cookies)) {
          let expires;

          // Handle different expiry date formats from various SDKs
          // Some provide timestamp, others ISO string
          if (v.expires) {
            expires = isNaN(new Date(v.expires).getTime())
              ? undefined
              : new Date(v.expires).toISOString();
          }

          // Set cookie with proper security attributes
          await CookieManager.set('https://' + domain, {
            name,
            value: v.value,
            domain,
            path: '/',
            secure: true, // HTTPS only
            httpOnly: false, // Allow JavaScript access
            ...(expires ? {expires} : {}),
            // sameSite: 'None', // Optional: uncomment if needed for cross-site requests
          });
        }

        // Build JavaScript code to inject cookies into document.cookie
        // This provides an additional layer of cookie injection for web content
        const js = Object.entries(cookies)
          .map(([name, v]) => {
            return `document.cookie = "${name}=${v.value}; path=/; domain=${domain}; Secure; SameSite=None";`;
          })
          .join('\n');

        setCookieScript(js);
        setCookieLoading(false);

        Logger.info('WebComponent', 'Cookie injection completed successfully', {
          routeKey,
          domain,
          cookieCount: Object.keys(cookies).length,
        });
      } catch (e) {
        Logger.error('WebComponent', 'Error building injected cookies', {
          routeKey,
          domain,
          error: e instanceof Error ? e.message : String(e),
        });
        setCookieLoading(false);
      }
    },
    [routeKey],
  );

  /**
   * Load cookies when component mounts and webSiteDomain is available
   * Only runs if loadCookies is enabled and webSiteDomain is provided
   */
  useEffect(() => {
    if (loadCookies && webSiteDomain) {
      Logger.info('WebComponent', 'Loading cookies for WebComponent', {
        webSiteDomain,
      });
      injectCookies(webSiteDomain);
    }
  }, [injectCookies, loadCookies, webSiteDomain]);

  /**
   * Request permissions when component mounts
   * Only runs if permissions array is not empty
   */
  useEffect(() => {
    if (permissions.length > 0) {
      handlePermissionRequest();
    }
  }, [permissions, handlePermissionRequest]);

  /**
   * Inject JavaScript code into WebView after it has loaded
   *
   * This function:
   * - Checks if WebView is ready and JavaScript hasn't been injected yet
   * - Combines all provided JavaScript code into a single script
   * - Injects the script into the WebView
   * - Prevents duplicate injections using hasInjectedJs ref
   * - Provides detailed logging for debugging
   */
  const injectJSCOdeAfterLoad = useCallback(() => {
    if (loading || !webViewRef?.current || !injectJs || hasInjectedJs.current) {
      Logger.debug('WebComponent', 'Skipping JS injection', {
        routeKey,
        loading,
        hasWebViewRef: !!webViewRef?.current,
        hasInjectJs: !!injectJs,
        alreadyInjected: hasInjectedJs.current,
      });
      return;
    }

    Logger.info('WebComponent', 'Injecting JavaScript into WebView', {
      routeKey,
      scriptCount: injectJs.length,
    });

    // Combine all JavaScript code into a single script
    let script = '';
    injectJs?.map(js => {
      script += js;
    });
    webViewRef.current.injectJavaScript(script);
    hasInjectedJs.current = true;

    Logger.info('WebComponent', 'JavaScript injection completed', {routeKey});
  }, [injectJs, loading, webViewRef, routeKey]);

  /**
   * Register WebView reference with the WebView manager
   * This allows other components to access this WebView instance
   */
  useEffect(() => {
    Logger.info('WebComponent', 'Registering WebView reference', {routeKey});
    registerWebViewRef(routeKey, webViewRef);
  }, [registerWebViewRef, routeKey, webViewRef]);

  /**
   * Inject JavaScript code when injectJs prop changes
   * Only runs if injectJs is provided
   */
  useEffect(() => {
    if (injectJs) {
      injectJSCOdeAfterLoad();
    }
  }, [injectJSCOdeAfterLoad, injectJs]);

  /**
   * Early return if component is not ready to render
   * This happens when neither initialUrl nor webSiteDomain is available,
   * or when cookies are still being loaded
   */
  if ((!initialUrl && !webSiteDomain) || cookieLoading) {
    Logger.debug('WebComponent', 'WebComponent not ready to render', {
      routeKey,
      hasInitialUrl: !!initialUrl,
      hasWebSiteDomain: !!webSiteDomain,
      cookieLoading,
    });
    return null;
  }

  /**
   * Show permission error UI with retry option
   * This is displayed when permissions are denied and user needs to grant them
   */
  if (permissionError) {
    Logger.warn('WebComponent', 'Showing permission error UI', {
      routeKey,
      permissionError,
    });
    return (
      <Container loading={false} keyBoardAvoid>
        <View style={styles.permissionErrorContainer}>
          <Text style={styles.permissionErrorText}>{permissionError}</Text>
          <TouchableOpacity
            style={styles.retryButton}
            onPress={handleRetryPermissions}
            disabled={permissionLoading}>
            <Text style={styles.retryButtonText}>
              {permissionLoading ? 'Requesting...' : 'Retry'}
            </Text>
          </TouchableOpacity>
        </View>
      </Container>
    );
  }

  /**
   * WebView configuration parameters
   * These are injected into the WebView for header/footer visibility control
   */
  const webViewParams = {
    showHeader: HEADER_CONFIG.showHeader,
    showFooter: FOOTER_CONFIG.showFooter,
  };

  /**
   * Handle WebView load completion
   *
   * This function:
   * - Logs successful load completion
   * - Sets loading state to false
   * - Injects scroll workaround to fix blank screen issues
   * - The scroll workaround forces a repaint after navigation
   */
  const handleLoadEnd = () => {
    Logger.info('WebComponent', 'WebView load completed', {
      routeKey,
      initialUrl,
      webSiteDomain,
    });
    setLoading(false);

    // Inject JavaScript into the WebView to force a scroll, which triggers a repaint
    // This is a workaround to fix blank screen issues after navigating back
    webViewRef.current?.injectJavaScript(`
    window.scrollTo(0, 1);
    window.scrollTo(0, 0);
    true;
  `);
  };

  /**
   * Determine final URL to load in WebView
   * Uses initialUrl if provided, otherwise constructs URL from webSiteDomain
   */
  const finalUrl = initialUrl || 'https://' + webSiteDomain + '/';

  /**
   * Log rendering information for debugging
   * This helps track component state and loading conditions
   */
  Logger.debug('WebComponent', 'Rendering WebComponent', {
    routeKey,
    finalUrl,
    loading: loading || customValues?.webview_navigation || permissionLoading,
    hasCustomValues: !!customValues?.webview_navigation,
  });

  /**
   * Render the WebView component with all necessary configurations
   *
   * Key features:
   * - Cookie injection for authentication
   * - JavaScript injection for enhanced functionality
   * - Permission-based features (geolocation, camera)
   * - Navigation event handling
   * - Loading state management
   */
  return (
    <Container
      loading={loading || customValues?.webview_navigation || permissionLoading}
      scrollEnable
      keyBoardAvoid>
      <WebView
        ref={webViewRef}
        source={{uri: finalUrl}}
        onLoadEnd={handleLoadEnd}
        // originWhitelist={['https://' + webSiteDomain, Config.DOMAIN]}
        sharedCookiesEnabled={true}
        thirdPartyCookiesEnabled={true}
        injectedJavaScriptBeforeContentLoaded={
          cookieScript + nativeNavigation() + nativeShareScript
        }
        geolocationEnabled={permissions.includes('location')}
        onMessage={webEventHandler}
        javaScriptEnabled={true}
        domStorageEnabled={true}
        nestedScrollEnabled
        injectedJavaScriptObject={webViewParams}
        onNavigationStateChange={navigationEventHandler}
        style={styles.webview}
        mediaPlaybackRequiresUserAction={false}
        allowsInlineMediaPlayback={true}
        javaScriptCanOpenWindowsAutomatically={false}
        setSupportMultipleWindows={false}
        textInteractionEnabled={true}
        scrollEnabled={true}
        renderLoading={() => <Loader loading={true} />}
      />
    </Container>
  );
}

/**
 * Component styles
 *
 * Styles for:
 * - WebView container
 * - Permission error UI
 * - Retry button
 */
const styles = StyleSheet.create({
  webview: {
    flex: 1,
  },
  permissionErrorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  permissionErrorText: {
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 20,
    color: '#666',
  },
  retryButton: {
    backgroundColor: '#007AFF',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 8,
  },
  retryButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});
