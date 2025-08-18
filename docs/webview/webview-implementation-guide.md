# WebView Implementation Guide

This guide explains how WebView is handled in the React Native app, including multiple WebView references, hooks, scripts, and data communication between native and web components.

## 🏗️ Architecture Overview

The WebView system is built around a centralized provider pattern with multiple WebView instances managed through a registry system. This allows for:

- **Multiple WebView instances**: Different screens can have their own WebView instances
- **Centralized state management**: All WebView state is managed through the WebViewProvider
- **Seamless navigation**: Native and web navigation work together
- **Data communication**: Bidirectional communication between native and web

## 🔧 Multiple WebView References

### Why Multiple WebView Refs?

The app maintains multiple WebView references for several reasons:

1. **Screen-specific WebViews**: Different screens may need separate WebView instances
2. **Navigation state preservation**: Each WebView maintains its own navigation history
3. **Performance optimization**: Prevents unnecessary re-renders and state conflicts
4. **Memory management**: Better control over WebView lifecycle

### WebView Registry System

```typescript
// src/shared/providers/web-view-provider.tsx
export const WebViewProvider = ({children}: {children: ReactNode}) => {
  // Registry of all WebView instances
  const webViewRef = useRef<Record<string, RefObject<WebView>>>({});

  // Current active WebView key
  const [currentWebViewKey, setCurrentWebViewKey] = useState('');

  // Current WebView reference
  const currentWebViewRef = webViewRef.current[currentWebViewKey];

  // Navigation history for each WebView
  const webviewRouteStack = useRef<{[key: string]: string[]}>({});
};
```

### Registering WebViews

```typescript
// In any component that uses WebView
const webViewRef = useRef<WebView>(null);
const {registerWebViewRef, setCurrentWebViewRef} = useWebView();

useEffect(() => {
  // Register with unique key (usually route key)
  registerWebViewRef(routeKey, webViewRef);

  // Set as current when component focuses
  setCurrentWebViewRef(routeKey);
}, []);
```

## 🎣 WebView Hooks

### useWebView Hook

The `useWebView` hook provides access to the WebView context:

```typescript
// src/shared/hooks/use-web-view.tsx
export const useWebView = () => {
  const context = useContext(WebViewContext);
  return {...context};
};
```

**Available methods and state:**

- `webViewRef`: Registry of all WebView instances
- `currentPath`: Current URL path
- `canGoBack`: Whether WebView can go back
- `isFocused`: Whether WebView is currently focused
- `currentWebViewRef`: Reference to current active WebView
- `registerWebViewRef()`: Register a new WebView instance
- `unregisterWebViewRef()`: Remove WebView from registry
- `setCurrentWebViewRef()`: Set active WebView
- `navigateToWebUrl()`: Navigate to URL in WebView
- `goBackInWebView()`: Go back in WebView history
- `updateCurrentPath()`: Update current path
- `setCanGoBack()`: Update back navigation state

### useWebViewEventHandler Hook

The `useWebViewEventHandler` hook handles communication between WebView and native:

```typescript
// src/shared/hooks/use-webview-event-handler.tsx
export const useWebViewEventHandler = () => {
  const {navigationReset, navigate} = useNavigate();
  const {updateCurrentPath, setCanGoBack, currentWebViewRef} = useWebView();
  const {fpi} = useFpi();

  // Handle logout from WebView
  const handleLogout = async () => {
    await CookieManager.clearAll();
    updateCurrentPath?.('/');
    setCanGoBack?.(false);
    navigationReset(ROUTES.LOGIN as never);
  };

  // Handle navigation events
  const navigationEventHandler = (e: WebViewNavigation) => {
    const url = e.url;
    updateCurrentPath?.(url);

    // Check if navigation should be handled natively
    const nativeNav = checkIfNativeNavigation(url);
    if (nativeNav) {
      currentWebViewRef?.current?.stopLoading();
      // Navigate to native screen
      if (nativeNav.clearStack) {
        navigationReset(nativeNav.navigationPath, nativeNav.params);
      } else {
        navigate(nativeNav.navigationPath, {
          ...nativeNav.params,
          pageValue: url,
        });
      }
      return false; // Prevent WebView navigation
    }
  };

  // Handle messages from WebView
  const handler = (event: WebViewMessageEvent) => {
    const eventPayload = JSON.parse(event.nativeEvent.data);

    switch (eventPayload.eventName) {
      case 'user.logout':
        return handleLogout();
      case 'canGoBack':
        setCanGoBack?.(eventPayload.eventData);
        return;
      default:
        return;
    }
  };

  return {
    webEventHandler: handler,
    navigationEventHandler,
  };
};
```

## 📜 WebView Scripts

The `web-view-scripts.ts` file contains JavaScript code that gets injected into WebViews:

### 1. User Data Injection

```typescript
// src/helper/web-view-scripts.ts
export const addUserDataInWebStore = (userData: any) => {
  return `(function waitForStore() {
    const interval = setInterval(function () {
      if (window.fpi?.store?.dispatch) {
        console.log("Injecting mobile user data into Redux store");
        
        window.fpi.store.dispatch({
          type: "auth/setUserData",
          payload: ${JSON.stringify({
            ...userData,
            isUserLogin: true,
            user_exists: true,
          })}
        });
        
        window.mobileUserData = ${JSON.stringify({
          ...userData,
          isUserLogin: true,
          user_exists: true,
        })};
        
        clearInterval(interval);
      }
    }, 100);
  })();`;
};
```

### 2. Logout Event Listener

```typescript
export const listenToLogoutEvent = () => {
  return `(function waitForFPI() {
    const interval = setInterval(function () {
      if (window?.FPI?.event) {
        window.FPI.event.on("user.logout", (e) => {
          window?.ReactNativeWebView?.postMessage(
            JSON.stringify({eventName: "user.logout", eventData: e})
          );
        });
        clearInterval(interval);
      }
    }, 100);
  })();`;
};
```

### 3. Native Navigation Interception

```typescript
export const nativeNavigation = () => {
  return `(function () {
    try {
      if (window.__NATIVE_NAV_INSTALLED__) return;
      window.__NATIVE_NAV_INSTALLED__ = true;

      const targetPaths = ${JSON.stringify(Object.keys(NATIVE_ROUTE_MAPPING))};
      let debounceTimer = null;

      function normalizePath(path) {
        return path.replace(/\\/+/g, '/').replace(/\\/$/, '');
      }

      function getCleanPath() {
        let path = window.location.pathname;
        return normalizePath(path.startsWith('/') ? path.slice(1) : path);
      }

      function handleBlockedNavigation(currentPath, fullPath) {
        document.documentElement.style.display = 'none';
        const navState = window.__NAVIGATION_STATE__ || {};
        const message = JSON.stringify({
          eventName: 'navigation',
          eventData: {
            path: currentPath,
            fullPath: fullPath,
            params: navState.params || {},
          },
        });

        if (window.ReactNativeWebView?.postMessage) {
          window.ReactNativeWebView.postMessage(message);
          console.log('[WebView] Intercepted native path:', currentPath);
        }

        window.history.back();
      }

      function interceptNavigation() {
        if (debounceTimer) clearTimeout(debounceTimer);
        debounceTimer = setTimeout(() => {
          const currentPath = getCleanPath();
          const fullPath = window.location.pathname + window.location.search;

          if (targetPaths.includes(currentPath)) {
            handleBlockedNavigation(currentPath, fullPath);
          }
        }, 500);
      }

      // Override history methods
      const originalPush = history.pushState;
      history.pushState = function (...args) {
        originalPush.apply(this, args);
        interceptNavigation();
      };

      const originalReplace = history.replaceState;
      history.replaceState = function (...args) {
        originalReplace.apply(this, args);
        interceptNavigation();
      };

      window.addEventListener('popstate', interceptNavigation);
      interceptNavigation();
    } catch (e) {
      console.error('nativeNavigation error:', e);
    }
  })();`;
};
```

### 4. Geolocation Support

```typescript
export const getWebViewLocation = () => {
  return `(function () {
    function postEvent(eventName, eventData) {
      window.ReactNativeWebView?.postMessage(
        JSON.stringify({ eventName, eventData })
      );
    }

    if (!navigator.geolocation) {
      postEvent("location_error", { message: "Geolocation is not supported" });
      return;
    }

    navigator.geolocation.getCurrentPosition(
      function (position) {
        postEvent("location_success", {
          latitude: position.coords.latitude,
          longitude: position.coords.longitude
        });
      },
      function (error) {
        postEvent("location_error", { message: error.message });
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 1000
      }
    );
  })();`;
};
```

### 5. Back Navigation

```typescript
export const goBackInWebScript = () => {
  return `(function () {
    if (window.history.length > 1) {
      window.history.back();
    } else {
      console.warn("No history to go back to.");
    }
  })();`;
};
```

## 🔄 Data Communication

### Native to WebView Communication

#### 1. Injected JavaScript Object

```typescript
// src/components/common/web-component/web-component.tsx
const webViewParams = {
  showHeader: HEADER_CONFIG.showHeader,
  showFooter: FOOTER_CONFIG.showFooter,
};

return (
  <WebView
    // ... other props
    injectedJavaScriptObject={webViewParams}
  />
);
```

#### 2. JavaScript Injection

```typescript
// Inject JavaScript after WebView loads
const injectJSCOdeAfterLoad = useCallback(() => {
  if (loading || !webViewRef?.current || !injectJs) {
    return;
  }
  let script = '';
  injectJs?.map(js => {
    script += js;
  });
  webViewRef.current.injectJavaScript(script);
}, [injectJs, loading, webViewRef]);
```

#### 3. Cookie Injection

```typescript
const injectCookies = async (domain: string) => {
  try {
    const cookies1 = await CookieManager.get('https://' + domain);
    const cookies2 = await CookieManager.get(Config.DOMAIN);
    const cookies = {...cookies1, ...cookies2};

    // Inject into Android WebView cookie store
    for (const [name, v] of Object.entries(cookies)) {
      await CookieManager.set('https://' + domain, {
        name,
        value: v.value,
        domain,
        path: '/',
        secure: true,
        httpOnly: false,
        ...(v.expires ? {expires: new Date(v.expires).toISOString()} : {}),
      });
    }

    // Build JS string to inject into window.document
    const js = Object.entries(cookies)
      .map(([name, v]) => {
        return `document.cookie = "${name}=${v.value}; path=/; domain=${domain}; Secure; SameSite=None";`;
      })
      .join('\n');

    setCookieScript(js);
  } catch (e) {
    console.error('Error building injected cookies:', e);
  }
};
```

### WebView to Native Communication

#### 1. PostMessage API

```typescript
// In WebView JavaScript
window.ReactNativeWebView.postMessage(
  JSON.stringify({
    eventName: 'user.logout',
    eventData: {reason: 'user_requested'},
  }),
);

// In React Native
const handler = (event: WebViewMessageEvent) => {
  const eventPayload = JSON.parse(event.nativeEvent.data);

  switch (eventPayload.eventName) {
    case 'user.logout':
      handleLogout();
      break;
    case 'canGoBack':
      setCanGoBack(eventPayload.eventData);
      break;
  }
};
```

#### 2. Navigation Events

```typescript
// WebView automatically sends navigation events
const navigationEventHandler = (e: WebViewNavigation) => {
  const url = e.url;
  updateCurrentPath?.(url);

  // Check for native navigation
  const nativeNav = checkIfNativeNavigation(url);
  if (nativeNav) {
    // Handle native navigation
    currentWebViewRef?.current?.stopLoading();
    navigate(nativeNav.navigationPath, nativeNav.params);
    return false;
  }
};
```

## 🎛️ Header and Footer Configuration

### Configuration Setup

```typescript
// src/app/config/config.ts
export const HEADER_CONFIG = {
  showHeader: false,
};

export const FOOTER_CONFIG = {
  showFooter: false,
};
```

### Injecting Configuration

```typescript
// src/components/common/web-component/web-component.tsx
const webViewParams = {
  showHeader: HEADER_CONFIG.showHeader,
  showFooter: FOOTER_CONFIG.showFooter,
};

return (
  <WebView
    // ... other props
    injectedJavaScriptObject={webViewParams}
  />
);
```

### Web Theme Usage

The web theme can access the injected configuration using the `injectedObjectJson` method:

```javascript
// In web theme JavaScript
if (window?.ReactNativeWebView?.injectedObjectJson?.()) {
  const showHeader = JSON.parse(
    window.ReactNativeWebView?.injectedObjectJson?.(),
  ).showHeader;
  reactNativeHeaderConfig.showHeader = showHeader;
}

if (!reactNativeHeaderConfig.showHeader) {
  return null;
}
```

### How showHeader Works

1. **Native Configuration**: The `HEADER_CONFIG.showHeader` value is set in the native config
2. **Injection**: This value is passed to WebView via `injectedJavaScriptObject`
3. **Web Access**: The web theme accesses this value using `window.ReactNativeWebView.injectedObjectJson()`
4. **Conditional Rendering**: Based on the value, the web theme shows/hides the header

## 🔧 WebView Component Implementation

### Complete WebView Component

```typescript
// src/components/common/web-component/web-component.tsx
export default function WebComponent({
  initialUrl,
  injectJs,
  loadCookies = true,
  routeKey,
  permissions = [],
}: WebComponentProps) {
  const webViewRef = useRef<WebView>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const {registerWebViewRef} = useWebView();
  const {webEventHandler, navigationEventHandler} = useWebViewEventHandler();
  const {webSiteDomain} = useApplicationConfig();
  const [cookieScript, setCookieScript] = useState('');

  // Register WebView
  useEffect(() => {
    registerWebViewRef(routeKey, webViewRef);
  }, [registerWebViewRef, routeKey, webViewRef]);

  // Inject cookies
  useEffect(() => {
    if (loadCookies) {
      injectCookies(webSiteDomain);
    }
  }, [loadCookies, webSiteDomain]);

  // Inject JavaScript after load
  useEffect(() => {
    if (injectJs) {
      injectJSCOdeAfterLoad();
    }
  }, [injectJSCOdeAfterLoad, injectJs]);

  const webViewParams = {
    showHeader: HEADER_CONFIG.showHeader,
    showFooter: FOOTER_CONFIG.showFooter,
  };

  return (
    <Container loading={loading} keyBoardAvoid>
      <WebView
        ref={webViewRef}
        source={{uri: initialUrl || 'https://' + webSiteDomain + '/'}}
        onLoadEnd={() => setLoading(false)}
        sharedCookiesEnabled={true}
        thirdPartyCookiesEnabled={true}
        injectedJavaScriptBeforeContentLoaded={
          cookieScript + nativeNavigation() + getWebViewLocation()
        }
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
      />
    </Container>
  );
}
```

## 🚀 Best Practices

### 1. WebView Registration

- Always register WebViews with unique keys
- Set the current WebView when the component focuses
- Unregister WebViews when components unmount

### 2. Memory Management

- Clean up WebView references on unmount
- Avoid keeping unnecessary WebView instances
- Use proper lifecycle management

### 3. Error Handling

- Handle WebView loading errors
- Implement fallback mechanisms
- Log errors for debugging

### 4. Performance

- Use `injectedJavaScriptBeforeContentLoaded` for critical scripts
- Minimize JavaScript injection after load
- Implement proper loading states

### 5. Security

- Validate all messages from WebView
- Sanitize data before injection
- Use secure cookie settings

## 🔍 Debugging

### Common Issues

1. **WebView not loading**: Check URL and network connectivity
2. **Scripts not injecting**: Verify script syntax and timing
3. **Navigation not working**: Check route mappings and event handlers
4. **Cookies not persisting**: Verify cookie domain and settings

### Debug Tools

```typescript
// Enable WebView debugging
import {WebView} from 'react-native-webview';

<WebView
  // ... other props
  onError={syntheticEvent => {
    const {nativeEvent} = syntheticEvent;
    console.warn('WebView error: ', nativeEvent);
  }}
  onHttpError={syntheticEvent => {
    const {nativeEvent} = syntheticEvent;
    console.warn('WebView HTTP error: ', nativeEvent);
  }}
  onMessage={event => {
    console.log('WebView message: ', event.nativeEvent.data);
  }}
/>;
```

This comprehensive guide covers all aspects of WebView implementation in the React Native app, from architecture to practical usage patterns.
