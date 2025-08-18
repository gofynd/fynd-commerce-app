# Navigation Best Practices

This document provides comprehensive guidelines and best practices for working with the navigation system in the Fynd Commerce App.

## 🎯 Overview

Following these best practices ensures:

- **Consistent Navigation**: Uniform navigation patterns across the app
- **Performance**: Optimized navigation operations
- **Maintainability**: Clean, readable, and maintainable code
- **Type Safety**: Full TypeScript support and error prevention
- **User Experience**: Smooth and intuitive navigation flows

## 🏗️ Architecture Best Practices

### 1. **Navigation Structure**

```typescript
// ✅ Good: Clear navigation hierarchy
<NavigationContainer ref={navigationRef}>
  <WebViewProvider>
    <Stack.Navigator>
      {/* Authentication screens */}
      <Stack.Screen name="Login" component={LoginPage} />
      <Stack.Screen name="Register" component={RegisterPage} />

      {/* Main app screens */}
      <Stack.Screen name="Home" component={StackNavigator} />
    </Stack.Navigator>
  </WebViewProvider>
</NavigationContainer>

// ❌ Avoid: Deeply nested navigation without clear purpose
<NavigationContainer>
  <Stack.Navigator>
    <Stack.Screen name="Main" component={MainNavigator} />
    <Stack.Screen name="Sub" component={SubNavigator} />
    <Stack.Screen name="Deep" component={DeepNavigator} />
  </Stack.Navigator>
</NavigationContainer>
```

### 2. **Route Organization**

```typescript
// ✅ Good: Organized route constants
export const ROUTES = {
  // Authentication
  LOGIN: 'Login',
  REGISTER: 'Register',
  FORGOT_PASSWORD: 'ForgotPassword',

  // Main app
  HOME: 'Home',
  WEB_VIEW: 'WebView',
  SECTION_PAGE: 'SectionPage',
} as const;

// ❌ Avoid: Scattered route definitions
const loginRoute = 'Login';
const homeRoute = 'Home';
// ... scattered throughout codebase
```

### 3. **Type Safety**

```typescript
// ✅ Good: Proper TypeScript types
export type RootStackParamList = {
  [ROUTES.LOGIN]: undefined;
  [ROUTES.HOME]: NavigatorScreenParams<StackParamList>;
  [ROUTES.WEB_VIEW]: {initialUrl?: string};
};

// Use typed navigation
const navigation = useNavigation<StackNavigationProp<RootStackParamList>>();

// ❌ Avoid: Using any types
const navigation = useNavigation<any>();
```

## 🧭 Navigation Patterns

### 1. **Simple Navigation**

```typescript
// ✅ Good: Clear and simple navigation
const {navigate} = useNavigate();

const handleLogin = () => {
  navigate('Login');
};

const handleProductView = (productId: string) => {
  navigate('WebView', {initialUrl: `/products/${productId}`});
};

// ❌ Avoid: Complex navigation logic in components
const handleNavigation = () => {
  if (isAuthenticated) {
    if (hasPermission) {
      navigate('Home');
    } else {
      navigate('Permission');
    }
  } else {
    navigate('Login');
  }
};
```

### 2. **Smart Web Navigation**

```typescript
// ✅ Good: Use smart navigation for web URLs
const {navigateToWeb} = useNavigate();

const handleUrlClick = (url: string) => {
  // Automatically chooses native or WebView
  navigateToWeb(url);
};

// ❌ Avoid: Manual URL routing
const handleUrlClick = (url: string) => {
  if (url.includes('/auth/')) {
    navigate('Login');
  } else if (url.includes('/products/')) {
    navigate('WebView', {initialUrl: url});
  } else {
    navigate('WebView', {initialUrl: url});
  }
};
```

### 3. **Navigation Reset**

```typescript
// ✅ Good: Use navigation reset for authentication flows
const {navigationReset} = useNavigate();

const handleLogout = () => {
  // Clear navigation history
  navigationReset('Login');
};

// ❌ Avoid: Multiple navigation calls
const handleLogout = () => {
  navigate('Login');
  // This doesn't clear the stack
};
```

## 🔧 Configuration Best Practices

### 1. **Route Mapping**

```typescript
// ✅ Good: Clear and organized route mapping
export const NATIVE_ROUTE_MAPPING = {
  // Authentication routes
  'auth/login': {
    name: ROUTES.LOGIN,
    clearStack: true,
    navigationPath: [ROUTES.LOGIN],
    pageType: 'custom_page',
  },

  // Section pages
  'sections/products': {
    name: ROUTES.SECTION_PAGE,
    clearStack: false,
    navigationPath: [ROUTES.SECTION_PAGE],
    pageType: 'section_page',
  },

  // WebView routes
  'products/detail': {
    name: ROUTES.WEB_VIEW,
    clearStack: false,
    navigationPath: [ROUTES.HOME, ROUTES.WEB_VIEW],
    pageType: 'custom_page',
  },
};

// ❌ Avoid: Inconsistent or unclear mappings
export const NATIVE_ROUTE_MAPPING = {
  login: {name: 'Login'}, // Missing required properties
  products: {name: 'WebView', clearStack: true}, // Inconsistent clearStack usage
};
```

### 2. **Page Type Usage**

```typescript
// ✅ Good: Use appropriate page types
'custom/feature': {
  pageType: 'custom_page', // For static native screens
},

'sections/dynamic': {
  pageType: 'section_page', // For dynamic content with theme data
},

// ❌ Avoid: Wrong page type for the use case
'static/info': {
  pageType: 'section_page', // Should be 'custom_page' for static content
},
```

## 🌐 WebView Best Practices

### 1. **WebView Registration**

```typescript
// ✅ Good: Proper WebView registration
const WebViewScreen = () => {
  const webViewRef = useRef<WebView>(null);
  const {registerWebViewRef, setCurrentWebViewRef} = useWebView();

  useEffect(() => {
    registerWebViewRef('main-webview', webViewRef);
    setCurrentWebViewRef('main-webview');
  }, []);

  useEffect(() => {
    return () => {
      // Cleanup registration
      unregisterWebViewRef('main-webview');
    };
  }, []);

  return <WebView ref={webViewRef} />;
};

// ❌ Avoid: Missing registration or cleanup
const WebViewScreen = () => {
  const webViewRef = useRef<WebView>(null);
  return <WebView ref={webViewRef} />; // No registration
};
```

### 2. **WebView Navigation**

```typescript
// ✅ Good: Proper WebView navigation handling
const {navigateToWebUrl, updateCurrentPath} = useWebView();

const handleNavigationStateChange = navState => {
  updateCurrentPath(navState.url);
};

const handleMessage = event => {
  try {
    const message = JSON.parse(event.nativeEvent.data);

    if (message.type === 'navigate') {
      navigateToWebUrl(message.url);
    }
  } catch (error) {
    console.error('Error parsing WebView message:', error);
  }
};

// ❌ Avoid: Direct WebView manipulation
const handleNavigation = url => {
  webViewRef.current?.injectJavaScript(`window.location.href = '${url}';`);
};
```

### 3. **Back Navigation**

```typescript
// ✅ Good: Smart back navigation
const {goBackInWebView, canGoBackInWebView} = useWebView();

const handleBackPress = () => {
  if (canGoBackInWebView()) {
    goBackInWebView();
  } else {
    // Handle app-level back navigation
    navigation.goBack();
  }
};

// ❌ Avoid: Ignoring WebView history
const handleBackPress = () => {
  navigation.goBack(); // Always goes back in native navigation
};
```

## 📊 Performance Best Practices

### 1. **Navigation Optimization**

```typescript
// ✅ Good: Memoized navigation handlers
const NavigationComponent = () => {
  const {navigate} = useNavigate();

  const handleProductClick = useCallback(
    (productId: string) => {
      navigate('WebView', {initialUrl: `/products/${productId}`});
    },
    [navigate],
  );

  return <ProductList onProductClick={handleProductClick} />;
};

// ❌ Avoid: Creating new functions on every render
const NavigationComponent = () => {
  const {navigate} = useNavigate();

  return (
    <ProductList
      onProductClick={productId => {
        navigate('WebView', {initialUrl: `/products/${productId}`});
      }}
    />
  );
};
```

### 2. **Route Change Optimization**

```typescript
// ✅ Good: Efficient route change handling
const useNavigationTracker = () => {
  const onRouteChange = useCallback(
    async (route: NavigationRoute) => {
      if (route.name === 'SectionPage' && route.params?.pageValue) {
        // Only fetch theme data when needed
        await fetchThemeData(route.params.pageValue);
      }
    },
    [fetchThemeData],
  );

  useEffect(() => {
    const unsubscribe = navigationRef.addListener('state', onRouteChange);
    return unsubscribe;
  }, [onRouteChange]);
};

// ❌ Avoid: Inefficient route change handling
const useNavigationTracker = () => {
  useEffect(() => {
    const unsubscribe = navigationRef.addListener('state', route => {
      // Fetch data on every route change
      fetchAllData();
    });
    return unsubscribe;
  }, []);
};
```

### 3. **WebView Performance**

```typescript
// ✅ Good: Optimized WebView configuration
const WebViewScreen = () => {
  return (
    <WebView
      cacheEnabled={true}
      cacheMode="LOAD_DEFAULT"
      javaScriptEnabled={true}
      domStorageEnabled={true}
      startInLoadingState={true}
      onLoadEnd={() => setLoading(false)}
    />
  );
};

// ❌ Avoid: Poor WebView configuration
const WebViewScreen = () => {
  return (
    <WebView
      cacheEnabled={false} // Disables caching
      javaScriptEnabled={false} // Disables JavaScript
    />
  );
};
```

## 🔍 Debugging Best Practices

### 1. **Navigation Logging**

```typescript
// ✅ Good: Comprehensive logging
const {navigate} = useNavigate();

const handleNavigation = (route: string, params?: any) => {
  Logger.info('Navigation', 'Initiating navigation', {
    route,
    params,
    timestamp: new Date().toISOString(),
  });

  try {
    navigate(route, params);
    Logger.info('Navigation', 'Navigation successful', {route});
  } catch (error) {
    Logger.error('Navigation', 'Navigation failed', {
      route,
      error: error.message,
    });
  }
};

// ❌ Avoid: No logging or error handling
const handleNavigation = (route: string) => {
  navigate(route); // No logging or error handling
};
```

### 2. **Error Handling**

```typescript
// ✅ Good: Proper error handling
const handleWebNavigation = async (url: string) => {
  try {
    const nativeRoute = checkIfNativeNavigation(url);

    if (nativeRoute) {
      navigate(nativeRoute.navigationPath, {pageValue: url});
    } else {
      navigateToWebUrl(url);
    }
  } catch (error) {
    Logger.error('Navigation', 'Web navigation failed', {
      url,
      error: error.message,
    });

    // Fallback to WebView
    navigateToWebUrl(url);
  }
};

// ❌ Avoid: No error handling
const handleWebNavigation = (url: string) => {
  const nativeRoute = checkIfNativeNavigation(url);
  navigate(nativeRoute.navigationPath, {pageValue: url});
};
```

### 3. **Debug Tools**

```typescript
// ✅ Good: Debug utilities
const debugNavigation = () => {
  const currentRoute = navigationRef.getCurrentRoute();
  const navigationState = navigationRef.getState();

  console.log('🔍 Navigation Debug:', {
    currentRoute: currentRoute?.name,
    navigationState: navigationState?.routes,
    timestamp: new Date().toISOString(),
  });
};

// Use in development
if (__DEV__) {
  debugNavigation();
}

// ❌ Avoid: No debug tools
// No debugging capabilities
```

## 🧪 Testing Best Practices

### 1. **Navigation Testing**

```typescript
// ✅ Good: Comprehensive navigation tests
describe('Navigation', () => {
  it('should navigate to login screen', () => {
    const {navigate} = useNavigate();
    navigate('Login');

    expect(navigationRef.getCurrentRoute()?.name).toBe('Login');
  });

  it('should handle web navigation with native mapping', () => {
    const {navigateToWeb} = useNavigate();
    navigateToWeb('/auth/login');

    expect(navigationRef.getCurrentRoute()?.name).toBe('Login');
  });

  it('should handle web navigation without native mapping', () => {
    const {navigateToWeb} = useNavigate();
    navigateToWeb('/unknown/route');

    expect(navigationRef.getCurrentRoute()?.name).toBe('WebView');
  });
});

// ❌ Avoid: No navigation testing
// No tests for navigation functionality
```

### 2. **WebView Testing**

```typescript
// ✅ Good: WebView integration tests
describe('WebView Integration', () => {
  it('should register WebView properly', () => {
    const {registerWebViewRef} = useWebView();
    const webViewRef = {current: null};

    registerWebViewRef('test-webview', webViewRef);

    expect(webViewRef.current).toBeDefined();
  });

  it('should handle WebView navigation', () => {
    const {navigateToWebUrl} = useWebView();

    navigateToWebUrl('/test');

    // Verify WebView navigation was triggered
    expect(mockWebView.injectJavaScript).toHaveBeenCalled();
  });
});

// ❌ Avoid: No WebView testing
// No tests for WebView functionality
```

## 🚀 Code Organization Best Practices

### 1. **File Structure**

```
src/
├── navigation/
│   ├── routes/
│   │   ├── root-router.tsx
│   │   └── stack-router.tsx
│   ├── types/
│   │   ├── root-router.type.ts
│   │   └── stack-router.type.ts
│   └── index.ts
├── shared/
│   ├── hooks/
│   │   ├── use-navigate.tsx
│   │   ├── use-navigation-tracker.tsx
│   │   └── use-web-view.tsx
│   └── providers/
│       └── web-view-provider.tsx
└── app/
    ├── constants/
    │   └── route-keys.ts
    └── config/
        └── config.ts
```

### 2. **Import Organization**

```typescript
// ✅ Good: Organized imports
// React and navigation
import React, {useRef, useEffect} from 'react';
import {NavigationContainer} from '@react-navigation/native';
import {createNativeStackNavigator} from '@react-navigation/native-stack';

// Local imports
import {useNavigate} from '../shared/hooks/use-navigate';
import {useWebView} from '../shared/hooks/use-web-view';
import {ROUTES} from '../app/constants/route-keys';

// ❌ Avoid: Scattered imports
import React from 'react';
import {useNavigate} from '../shared/hooks/use-navigate';
import {NavigationContainer} from '@react-navigation/native';
import {ROUTES} from '../app/constants/route-keys';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
```

### 3. **Component Organization**

```typescript
// ✅ Good: Well-organized component
const NavigationComponent = () => {
  // Hooks
  const {navigate, navigateToWeb} = useNavigate();
  const {navigateToWebUrl} = useWebView();

  // Event handlers
  const handleLogin = useCallback(() => {
    navigate('Login');
  }, [navigate]);

  const handleProductClick = useCallback(
    (productId: string) => {
      navigateToWeb(`/products/${productId}`);
    },
    [navigateToWeb],
  );

  // Render
  return (
    <div>
      <button onClick={handleLogin}>Login</button>
      <ProductList onProductClick={handleProductClick} />
    </div>
  );
};

// ❌ Avoid: Poorly organized component
const NavigationComponent = () => {
  const {navigate, navigateToWeb} = useNavigate();
  const {navigateToWebUrl} = useWebView();

  return (
    <div>
      <button onClick={() => navigate('Login')}>Login</button>
      <ProductList onProductClick={id => navigateToWeb(`/products/${id}`)} />
    </div>
  );
};
```

## 🔒 Security Best Practices

### 1. **URL Validation**

```typescript
// ✅ Good: URL validation
const isValidUrl = (url: string): boolean => {
  try {
    const parsedUrl = new URL(url);
    return parsedUrl.protocol === 'https:' || parsedUrl.protocol === 'http:';
  } catch {
    return false;
  }
};

const handleNavigation = (url: string) => {
  if (!isValidUrl(url)) {
    Logger.warn('Navigation', 'Invalid URL provided', {url});
    return;
  }

  navigateToWeb(url);
};

// ❌ Avoid: No URL validation
const handleNavigation = (url: string) => {
  navigateToWeb(url); // No validation
};
```

### 2. **Parameter Sanitization**

```typescript
// ✅ Good: Parameter sanitization
const sanitizeParams = (params: any): any => {
  if (typeof params !== 'object' || params === null) {
    return {};
  }

  // Remove sensitive data
  const {password, token, ...sanitizedParams} = params;

  return sanitizedParams;
};

const handleNavigation = (route: string, params?: any) => {
  const sanitizedParams = sanitizeParams(params);
  navigate(route, sanitizedParams);
};

// ❌ Avoid: No parameter sanitization
const handleNavigation = (route: string, params?: any) => {
  navigate(route, params); // Could include sensitive data
};
```

## 📱 Platform-Specific Best Practices

### 1. **iOS Considerations**

```typescript
// ✅ Good: iOS-specific configuration
const screenOptions = {
  headerShown: false,
  gestureEnabled: true,
  gestureDirection: 'horizontal',
  animation: 'slide_from_right',
};

// ❌ Avoid: Ignoring iOS-specific features
const screenOptions = {
  headerShown: false,
  // Missing iOS-specific configurations
};
```

### 2. **Android Considerations**

```typescript
// ✅ Good: Android-specific configuration
const screenOptions = {
  headerShown: false,
  gestureEnabled: true,
  animation: 'slide_from_right',
  // Android-specific options
  cardStyleInterpolator: CardStyleInterpolators.forHorizontalIOS,
};

// ❌ Avoid: Ignoring Android-specific features
const screenOptions = {
  headerShown: false,
  // Missing Android-specific configurations
};
```

---

Following these best practices ensures a robust, maintainable, and performant navigation system. Always consider the specific requirements of your app and adjust these practices accordingly.
