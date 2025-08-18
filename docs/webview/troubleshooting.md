# WebView Troubleshooting Guide

This guide helps you identify and resolve common WebView issues in the React Native app.

## 🔍 Common Issues

### 1. WebView Not Loading

**Symptoms:**

- WebView shows blank screen
- Loading spinner never disappears
- Network errors in console

**Possible Causes:**

- Invalid URL
- Network connectivity issues
- Domain whitelist restrictions
- SSL certificate problems

**Solutions:**

```typescript
// Check URL validity
const isValidUrl = (url: string) => {
  try {
    new URL(url);
    return true;
  } catch {
    return false;
  }
};

// Add error handling
<WebView
  source={{uri: initialUrl}}
  onError={syntheticEvent => {
    const {nativeEvent} = syntheticEvent;
    console.error('WebView error:', nativeEvent);
    // Show fallback UI
  }}
  onHttpError={syntheticEvent => {
    const {nativeEvent} = syntheticEvent;
    console.error('WebView HTTP error:', nativeEvent);
    // Handle HTTP errors
  }}
  renderError={errorDomain => {
    return (
      <View style={styles.errorContainer}>
        <Text>Failed to load content</Text>
        <TouchableOpacity onPress={() => webViewRef.current?.reload()}>
          <Text>Retry</Text>
        </TouchableOpacity>
      </View>
    );
  }}
/>;
```

### 2. Session Not Syncing

**Symptoms:**

- User appears logged out in WebView
- Cookies not persisting
- Authentication state mismatch

**Debug Steps:**

```typescript
// 1. Check user data in native
const userData = useSelector(fpi.getters.USER_DATA);
console.log('Native user data:', userData);

// 2. Check WebView session
const debugWebViewSession = () => {
  const script = `
    console.log('WebView user data:', window.mobileUserData);
    console.log('WebView cookies:', document.cookie);
    console.log('WebView store state:', window.fpi?.store?.getState());
    true;
  `;
  webViewRef.current?.injectJavaScript(script);
};

// 3. Check cookie injection
const checkCookies = async () => {
  const cookies = await CookieManager.get(Config.DOMAIN);
  console.log('Native cookies:', cookies);
};

// 4. Force session sync
const forceSessionSync = () => {
  if (userData && webViewRef.current) {
    const script = addUserDataInWebStore(userData);
    webViewRef.current.injectJavaScript(script);
  }
};
```

**Solutions:**

```typescript
// Ensure proper timing for session injection
useEffect(() => {
  if (userData && isFocused && webViewRef.current) {
    // Wait for WebView to be ready
    setTimeout(() => {
      const script = addUserDataInWebStore(userData);
      webViewRef.current?.injectJavaScript(script);
    }, 1000);
  }
}, [userData, isFocused]);

// Verify cookie injection
useEffect(() => {
  if (loadCookies && webSiteDomain) {
    injectCookies(webSiteDomain);
  }
}, [loadCookies, webSiteDomain]);
```

### 3. Navigation Issues

**Symptoms:**

- Back button not working
- Navigation to native screens not working
- URL changes not detected

**Debug Steps:**

```typescript
// 1. Check navigation state
const {canGoBack, currentPath, isFocused} = useWebView();
console.log('Navigation state:', {canGoBack, currentPath, isFocused});

// 2. Check route mappings
import {NATIVE_ROUTE_MAPPING} from '../app/config/config';
console.log('Route mappings:', NATIVE_ROUTE_MAPPING);

// 3. Test URL resolution
import {checkIfNativeNavigation} from '../shared/utils/helper';
const result = checkIfNativeNavigation('/auth/login');
console.log('Navigation result:', result);
```

**Solutions:**

```typescript
// Ensure proper WebView registration
useEffect(() => {
  if (webViewRef.current) {
    registerWebViewRef(routeKey, webViewRef);
    setCurrentWebViewRef(routeKey);
  }

  return () => {
    unregisterWebViewRef(routeKey);
  };
}, [routeKey]);

// Handle navigation state changes
const handleNavigationStateChange = (navState: any) => {
  console.log('Navigation state change:', navState);
  updateCurrentPath(navState.url);

  // Check for native navigation
  const nativeNav = checkIfNativeNavigation(navState.url);
  if (nativeNav) {
    console.log('Intercepting native navigation:', nativeNav);
    // Handle native navigation
  }
};
```

### 4. Script Injection Problems

**Symptoms:**

- JavaScript not executing in WebView
- User data not appearing
- Events not firing

**Debug Steps:**

```typescript
// 1. Check script injection timing
const injectJSCOdeAfterLoad = useCallback(() => {
  if (loading || !webViewRef?.current || !injectJs) {
    console.log('Script injection blocked:', {
      loading,
      hasRef: !!webViewRef?.current,
      hasScripts: !!injectJs,
    });
    return;
  }

  console.log('Injecting scripts:', injectJs);
  let script = '';
  injectJs?.map(js => {
    script += js;
  });
  webViewRef.current.injectJavaScript(script);
}, [injectJs, loading, webViewRef]);

// 2. Test script execution
const testScriptInjection = () => {
  const testScript = `
    console.log('Script injection test successful');
    window.testInjection = true;
    true;
  `;
  webViewRef.current?.injectJavaScript(testScript);
};

// 3. Check for JavaScript errors
<WebView
  onMessage={event => {
    console.log('WebView message:', event.nativeEvent.data);
  }}
  onError={syntheticEvent => {
    console.error('WebView JavaScript error:', syntheticEvent.nativeEvent);
  }}
/>;
```

**Solutions:**

```typescript
// Use proper injection timing
useEffect(() => {
  if (!loading && webViewRef.current && injectJs) {
    // Wait for WebView to be fully loaded
    setTimeout(() => {
      injectJSCOdeAfterLoad();
    }, 500);
  }
}, [loading, injectJs]);

// Verify script content
const validateScripts = (scripts: string[]) => {
  scripts.forEach((script, index) => {
    try {
      // Basic validation
      if (!script.includes('function') && !script.includes('window')) {
        console.warn(`Script ${index} may be invalid:`, script);
      }
    } catch (error) {
      console.error(`Error validating script ${index}:`, error);
    }
  });
};
```

### 5. Performance Issues

**Symptoms:**

- WebView slow to load
- Memory leaks
- App crashes

**Debug Steps:**

```typescript
// 1. Monitor memory usage
useEffect(() => {
  if (__DEV__) {
    const interval = setInterval(() => {
      console.log('WebView memory usage check');
      // Add memory monitoring logic
    }, 30000);

    return () => clearInterval(interval);
  }
}, []);

// 2. Check WebView lifecycle
useEffect(() => {
  return () => {
    // Cleanup on unmount
    if (webViewRef.current) {
      webViewRef.current.stopLoading();
    }
    unregisterWebViewRef(routeKey);
  };
}, [routeKey]);
```

**Solutions:**

```typescript
// Optimize WebView configuration
<WebView
  // ... other props
  cacheEnabled={true}
  cacheMode="LOAD_DEFAULT"
  incognito={false}
  domStorageEnabled={true}
  javaScriptEnabled={true}
  // Disable unnecessary features
  javaScriptCanOpenWindowsAutomatically={false}
  setSupportMultipleWindows={false}
  // Optimize rendering
  scalesPageToFit={true}
  allowsBackForwardNavigationGestures={true}
/>;

// Implement proper cleanup
const cleanupWebView = () => {
  if (webViewRef.current) {
    webViewRef.current.stopLoading();
    webViewRef.current.clearCache();
  }
};
```

## 🔧 Debug Tools

### 1. WebView Debug Console

```typescript
const enableWebViewDebug = () => {
  const debugScript = `
    // Enable console logging
    console.log = function(...args) {
      window.ReactNativeWebView.postMessage(JSON.stringify({
        type: 'console.log',
        data: args
      }));
    };
    
    // Enable error logging
    console.error = function(...args) {
      window.ReactNativeWebView.postMessage(JSON.stringify({
        type: 'console.error',
        data: args
      }));
    };
    
    true;
  `;

  webViewRef.current?.injectJavaScript(debugScript);
};

// Handle debug messages
const handleDebugMessage = (event: WebViewMessageEvent) => {
  try {
    const message = JSON.parse(event.nativeEvent.data);
    if (message.type === 'console.log') {
      console.log('WebView log:', ...message.data);
    } else if (message.type === 'console.error') {
      console.error('WebView error:', ...message.data);
    }
  } catch (error) {
    // Handle regular messages
  }
};
```

### 2. Session State Monitor

```typescript
const SessionMonitor = () => {
  const {currentPath, canGoBack, isFocused} = useWebView();
  const userData = useSelector(fpi.getters.USER_DATA);

  useEffect(() => {
    if (__DEV__) {
      console.log('=== Session State ===');
      console.log('Current Path:', currentPath);
      console.log('Can Go Back:', canGoBack);
      console.log('Is Focused:', isFocused);
      console.log('User Data:', userData);
    }
  }, [currentPath, canGoBack, isFocused, userData]);

  return null;
};
```

### 3. Network Debugger

```typescript
const NetworkDebugger = () => {
  const [networkState, setNetworkState] = useState('unknown');

  useEffect(() => {
    const checkNetwork = async () => {
      try {
        const response = await fetch('https://www.google.com');
        setNetworkState(response.ok ? 'connected' : 'error');
      } catch (error) {
        setNetworkState('disconnected');
      }
    };

    checkNetwork();
    const interval = setInterval(checkNetwork, 30000);
    return () => clearInterval(interval);
  }, []);

  if (__DEV__) {
    console.log('Network state:', networkState);
  }

  return null;
};
```

## 🚨 Emergency Procedures

### 1. Force WebView Reset

```typescript
const forceWebViewReset = () => {
  // Clear all WebView data
  webViewRef.current?.clearCache();
  webViewRef.current?.clearHistory();
  webViewRef.current?.reload();

  // Reset session state
  dispatch(clearUserData());
  CookieManager.clearAll();

  // Navigate to login
  navigationReset(ROUTES.LOGIN);
};
```

### 2. Debug Mode Toggle

```typescript
const [debugMode, setDebugMode] = useState(__DEV__);

const toggleDebugMode = () => {
  setDebugMode(!debugMode);

  if (debugMode) {
    // Enable debug features
    enableWebViewDebug();
  }
};

// Add to WebView
<WebView
  // ... other props
  debuggingEnabled={debugMode}
  onMessage={debugMode ? handleDebugMessage : handleMessage}
/>;
```

### 3. Session Recovery

```typescript
const recoverSession = async () => {
  try {
    // Check stored authentication
    const token = await AsyncStorage.getItem('authToken');
    const userData = await AsyncStorage.getItem('userData');

    if (token && userData) {
      // Restore session
      dispatch(setUserData(JSON.parse(userData)));

      // Sync with WebView
      if (webViewRef.current) {
        const script = addUserDataInWebStore(JSON.parse(userData));
        webViewRef.current.injectJavaScript(script);
      }
    } else {
      // Redirect to login
      navigationReset(ROUTES.LOGIN);
    }
  } catch (error) {
    console.error('Session recovery failed:', error);
    navigationReset(ROUTES.LOGIN);
  }
};
```

## 📋 Checklist

Before reporting a WebView issue, verify:

- [ ] WebView is properly registered with unique key
- [ ] User data is available in native state
- [ ] Cookies are being injected correctly
- [ ] Navigation state is being tracked
- [ ] Scripts are being injected at the right time
- [ ] Network connectivity is stable
- [ ] URL is valid and accessible
- [ ] No JavaScript errors in WebView console
- [ ] Session state is synchronized
- [ ] Proper cleanup is implemented

## 📞 Getting Help

When reporting WebView issues, include:

1. **Error messages** from console
2. **Steps to reproduce** the issue
3. **Device/OS information**
4. **Network conditions**
5. **Session state** at time of issue
6. **WebView configuration** being used
7. **Any recent changes** to the codebase

This troubleshooting guide should help you resolve most WebView-related issues in the React Native app.
