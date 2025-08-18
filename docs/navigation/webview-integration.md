# WebView Integration Documentation

This document explains how WebView and native navigation work together in the Fynd Commerce App, providing a seamless hybrid experience.

## 🎯 Overview

The WebView integration system allows the app to:

- Display web content within native screens
- Navigate between web and native content seamlessly
- Maintain proper navigation history
- Handle back button behavior correctly
- Manage multiple WebView instances

## 🏗️ Architecture

### WebView Provider

The `WebViewProvider` is the central component that manages all WebView-related functionality:

```typescript
// src/shared/providers/web-view-provider.tsx
export const WebViewProvider = ({children}: {children: ReactNode}) => {
  // Manages multiple WebView instances
  const webViewRef = useRef<Record<string, RefObject<WebView>>>({});

  // Tracks current path and navigation state
  const [currentPath, setCurrentPath] = useState('/');
  const [canGoBack, setCanGoBack] = useState(false);
  const [isFocused, setIsFocused] = useState(false);

  // Navigation history for each WebView
  const webviewRouteStack = useRef<{[key: string]: string[]}>({});
};
```

### Key Components

1. **WebView Registry**: Manages multiple WebView instances
2. **Navigation History**: Tracks WebView navigation stack
3. **Focus Management**: Handles WebView focus states
4. **URL Management**: Manages current paths and navigation

## 🔄 Navigation Flow

### 1. **URL Navigation Decision**

![URL Navigation Decision](../images/native-navigation.png)

### 2. **WebView Navigation Process**

```typescript
const navigateToWebUrl = (path: string) => {
  // If WebView is focused, navigate within it
  if (isFocused && currentWebViewRef?.current) {
    currentWebViewRef.current.injectJavaScript(`
      window.history.pushState({}, '', '${path}');
      window.dispatchEvent(new Event('popstate'));
      true;
    `);
  } else {
    // Otherwise, open new WebView screen
    navigate([ROUTES.WEB_VIEW], {
      initialUrl: fullUrl,
    });
  }
};
```

## 🎮 WebView Management

### Registering WebViews

```typescript
const {registerWebViewRef} = useWebView();
const webViewRef = useRef<WebView>(null);

useEffect(() => {
  // Register WebView with unique key
  registerWebViewRef('main-webview', webViewRef);
}, []);
```

### Setting Current WebView

```typescript
const {setCurrentWebViewRef} = useWebView();

useEffect(() => {
  // Set as current when component focuses
  setCurrentWebViewRef('main-webview');
}, []);
```

### WebView State Tracking

```typescript
const {
  currentPath, // Current URL path
  canGoBack, // Can go back in history
  isFocused, // Is WebView focused
  currentWebViewRef, // Current WebView reference
} = useWebView();
```

## 🧭 Navigation History Management

### Route Stack Tracking

```typescript
const webviewRouteStack = useRef<{[key: string]: string[]}>({});

const pushWebViewRoute = (key: string, path: string) => {
  const currentRoute = webviewRouteStack.current[key];

  if (currentRoute) {
    // Avoid duplicate entries
    if (currentRoute[currentRoute.length - 1] !== path) {
      currentRoute.push(path);
    }
  } else {
    // Create new stack
    webviewRouteStack.current[key] = [path];
  }

  // Update back button state
  handleUpdateCanGoBack();
};
```

### Back Navigation Logic

```typescript
const goBackInWebView = () => {
  if (canGoBack) {
    // Go back within WebView
    currentWebViewRef?.current?.injectJavaScript(goBackInWebScript());
    webviewRouteStack.current[currentWebViewKey]?.pop();
  } else if (navigation.canGoBack()) {
    // Go back in native navigation
    navigation.goBack();
  } else {
    // Cannot go back
    Logger.warn('Cannot go back in WebView or navigation');
  }
};
```

## 🔧 WebView Configuration

### Basic WebView Setup

```typescript
import React, {useRef, useEffect} from 'react';
import {WebView} from 'react-native-webview';
import {useWebView} from '../shared/hooks/use-web-view';

const WebViewScreen = () => {
  const webViewRef = useRef<WebView>(null);
  const {
    registerWebViewRef,
    setCurrentWebViewRef,
    updateCurrentPath,
    setIsFocused,
  } = useWebView();

  useEffect(() => {
    // Register WebView
    registerWebViewRef('main-webview', webViewRef);
    setCurrentWebViewRef('main-webview');
    setIsFocused(true);
  }, []);

  const handleNavigationStateChange = navState => {
    // Update current path when WebView navigates
    updateCurrentPath(navState.url);
  };

  return (
    <WebView
      ref={webViewRef}
      source={{uri: 'https://example.com'}}
      onNavigationStateChange={handleNavigationStateChange}
      onFocus={() => setIsFocused(true)}
      onBlur={() => setIsFocused(false)}
    />
  );
};
```

### Advanced WebView Configuration

```typescript
const WebViewScreen = () => {
  // ... basic setup

  const injectedJavaScript = `
    // Inject custom JavaScript
    window.ReactNativeWebView = {
      postMessage: (message) => {
        window.ReactNative.postMessage(JSON.stringify(message));
      }
    };
    
    // Handle navigation events
    window.addEventListener('popstate', () => {
      window.ReactNativeWebView.postMessage({
        type: 'navigation',
        url: window.location.href
      });
    });
    
    true;
  `;

  const handleMessage = event => {
    try {
      const message = JSON.parse(event.nativeEvent.data);

      switch (message.type) {
        case 'navigation':
          updateCurrentPath(message.url);
          break;
        case 'navigate':
          navigateToWebUrl(message.url);
          break;
      }
    } catch (error) {
      console.error('Error parsing WebView message:', error);
    }
  };

  return (
    <WebView
      ref={webViewRef}
      source={{uri: 'https://example.com'}}
      injectedJavaScript={injectedJavaScript}
      onMessage={handleMessage}
      onNavigationStateChange={handleNavigationStateChange}
      javaScriptEnabled={true}
      domStorageEnabled={true}
      startInLoadingState={true}
      scalesPageToFit={true}
      allowsBackForwardNavigationGestures={true}
    />
  );
};
```

## 🔗 Native-Web Communication

### WebView to Native Communication

```typescript
// In WebView JavaScript
window.ReactNativeWebView.postMessage({
  type: 'navigate',
  url: '/products/123',
});

// In React Native
const handleMessage = event => {
  const message = JSON.parse(event.nativeEvent.data);

  if (message.type === 'navigate') {
    navigateToWebUrl(message.url);
  }
};
```

### Native to WebView Communication

```typescript
// Inject JavaScript to navigate within WebView
const navigateInWebView = (url: string) => {
  currentWebViewRef?.current?.injectJavaScript(`
    window.location.href = '${url}';
    true;
  `);
};

// Update WebView state
const updateWebViewState = (state: any) => {
  currentWebViewRef?.current?.injectJavaScript(`
    window.appState = ${JSON.stringify(state)};
    window.dispatchEvent(new CustomEvent('stateChange', { detail: window.appState }));
    true;
  `);
};
```

## 🎯 URL Mapping and Routing

### Native Route Mapping

```typescript
// src/app/config/config.ts
export const NATIVE_ROUTE_MAPPING = {
  'auth/login': {
    name: ROUTES.LOGIN,
    clearStack: true,
    navigationPath: [ROUTES.LOGIN],
    pageType: 'custom_page',
  },
  'sections/test': {
    name: ROUTES.SECTION_PAGE,
    clearStack: false,
    navigationPath: [ROUTES.SECTION_PAGE],
    pageType: 'section_page',
  },
};
```

### URL Resolution Process

```typescript
const checkIfNativeNavigation = (urlOrPath: string) => {
  let path: string;

  try {
    // Parse as full URL
    const parsedURL = new URL(urlOrPath);
    path = parsedURL.pathname;
  } catch (err) {
    // Treat as path
    path = urlOrPath;
  }

  // Normalize path
  if (path.startsWith('/')) {
    path = path.slice(1);
  }

  // Check for native mapping
  return NATIVE_ROUTE_MAPPING[path] || false;
};
```

## 🔄 Navigation State Management

### WebView Focus Management

```typescript
const [isFocused, setIsFocused] = useState(false);

// Set focus when WebView becomes active
const handleFocus = () => {
  setIsFocused(true);
  setCurrentWebViewRef('main-webview');
};

// Clear focus when WebView becomes inactive
const handleBlur = () => {
  setIsFocused(false);
};
```

### Navigation State Updates

```typescript
const updateCurrentPath = (path: string) => {
  setCurrentPath(path);
  pushWebViewRoute(currentWebViewKey, path);
};

const handleUpdateCanGoBack = useCallback(() => {
  if (currentWebViewKey) {
    const routeStack = webviewRouteStack.current[currentWebViewKey];
    setCanGoBack(routeStack?.length > 1 || navigation.canGoBack());
  } else {
    setCanGoBack(false);
  }
}, [currentWebViewKey, navigation]);
```

## 🐛 Troubleshooting

### Common Issues

#### 1. **WebView Not Navigating**

```typescript
// Check WebView registration
const {currentWebViewRef} = useWebView();
console.log('Current WebView ref:', currentWebViewRef?.current);

// Check focus state
console.log('WebView focused:', isFocused);
```

#### 2. **Back Navigation Not Working**

```typescript
// Check navigation history
const {canGoBackInWebView} = useWebView();
console.log('Can go back:', canGoBackInWebView());

// Check route stack
console.log('Route stack:', webviewRouteStack.current);
```

#### 3. **URL Mapping Issues**

```typescript
// Verify route mapping
import {NATIVE_ROUTE_MAPPING} from '../app/config/config';
console.log('Route mappings:', NATIVE_ROUTE_MAPPING);

// Test URL resolution
import {checkIfNativeNavigation} from '../shared/utils/helper';
const result = checkIfNativeNavigation('/auth/login');
console.log('Navigation result:', result);
```

### Debug Logging

```typescript
// Enable detailed logging
Logger.debug('WebViewProvider', 'Navigation state:', {
  currentPath,
  canGoBack,
  isFocused,
  currentWebViewKey,
  routeStack: webviewRouteStack.current,
});
```

## 🚀 Performance Optimization

### WebView Caching

```typescript
const WebViewScreen = () => {
  return (
    <WebView
      // ... other props
      cacheEnabled={true}
      cacheMode="LOAD_DEFAULT"
      incognito={false}
    />
  );
};
```

### Memory Management

```typescript
useEffect(() => {
  return () => {
    // Cleanup WebView registration
    unregisterWebViewRef('main-webview');
  };
}, []);
```

### Lazy Loading

```typescript
const [webViewReady, setWebViewReady] = useState(false);

const handleLoadEnd = () => {
  setWebViewReady(true);
};

return (
  <>
    {!webViewReady && <LoadingSpinner />}
    <WebView
      onLoadEnd={handleLoadEnd}
      // ... other props
    />
  </>
);
```

---

This documentation covers the WebView integration system. For more specific implementation details, refer to the navigation hooks documentation and route configuration guides.
