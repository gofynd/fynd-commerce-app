# Navigation Hooks Documentation

This document provides detailed documentation for the navigation hooks used in the Fynd Commerce App. These hooks provide a clean, type-safe interface for all navigation operations.

## 🎯 Overview

The navigation system provides three main hooks:

1. **`useNavigate`** - Main navigation utility for all navigation operations
2. **`useNavigationTracker`** - Route change tracking and analytics
3. **`useWebView`** - WebView-specific navigation operations

## 🧭 useNavigate Hook

### Import

```typescript
import {useNavigate} from '../shared/hooks/use-navigate';
```

### API Reference

#### `navigate(route: string | string[], params?: any)`

Navigates to a route with optional parameters.

**Parameters:**

- `route`: Route name or array of nested route names
- `params`: Optional parameters to pass to the route

**Examples:**

```typescript
const {navigate} = useNavigate();

// Simple navigation
navigate('Login');

// Navigation with parameters
navigate('WebView', {initialUrl: 'https://example.com'});

// Nested navigation
navigate(['Home', 'WebView'], {initialUrl: 'https://example.com'});
```

#### `navigateToWeb(url: string)`

Smart navigation that automatically chooses between native and WebView routes.

**Parameters:**

- `url`: Web URL or path to navigate to

**Behavior:**

1. Checks if the URL has a native route mapping
2. If mapped, navigates to the native screen
3. If not mapped, navigates to WebView with the URL

**Examples:**

```typescript
const {navigateToWeb} = useNavigate();

// Maps to native Login screen (if configured)
navigateToWeb('/auth/login');

// Opens in WebView
navigateToWeb('/products/123');

// Handles full URLs
navigateToWeb('https://example.com/products');
```

#### `navigationReset(route: string | string[], params?: any)`

Resets the navigation stack to a specific route.

**Parameters:**

- `route`: Route name or array of nested route names
- `params`: Optional parameters to pass to the route

**Examples:**

```typescript
const {navigationReset} = useNavigate();

// Reset to Login screen
navigationReset('Login');

// Reset with parameters
navigationReset('Home', {initialUrl: 'https://example.com'});
```

### Advanced Usage

#### Nested Navigation

```typescript
const {navigate} = useNavigate();

// Navigate to deeply nested routes
navigate(['Home', 'WebView', 'SectionPage'], {
  pageValue: 'products',
  sectionId: '123',
});
```

#### Error Handling

```typescript
const {navigate} = useNavigate();

try {
  navigate('SomeRoute');
} catch (error) {
  console.error('Navigation failed:', error);
  // Fallback navigation
  navigate('Home');
}
```

## 📊 useNavigationTracker Hook

### Import

```typescript
import {
  useNavigationTracker,
  navigationRef,
} from '../shared/hooks/use-navigation-tracker';
```

### Purpose

The `useNavigationTracker` hook provides:

- Route change detection and tracking
- Page value extraction from URLs
- Theme data fetching for section pages
- Navigation analytics and logging

### Usage

```typescript
// In your root component
import {useNavigationTracker} from '../shared/hooks/use-navigation-tracker';

function App() {
  useNavigationTracker(); // Automatically tracks navigation changes

  return (
    <NavigationContainer ref={navigationRef}>
      {/* Your navigation structure */}
    </NavigationContainer>
  );
}
```

### Features

#### 1. **Route Change Detection**

- Automatically detects when routes change
- Logs navigation events for debugging
- Tracks navigation performance

#### 2. **Page Value Extraction**

```typescript
// Extracts page values from URLs like:
// '/sections/products' → pageValue: 'products'
// '/page/about' → pageValue: 'about'
// '/c/custom/path' → pageValue: 'custom:::path'
```

#### 3. **Theme Data Fetching**

- Automatically fetches theme data for section pages
- Integrates with FPI client for data fetching
- Handles errors gracefully

#### 4. **URL Parsing**

```typescript
// Handles different URL patterns:
// Custom pages: '/c/custom/path'
// Section pages: '/sections/sectionName'
// Page routes: '/page/pageName'
// Default routes: '/home' or '/products/123'
```

### Configuration

#### Path Types

```typescript
const PATH_TYPES = {
  CUSTOM: 'c', // Custom pages
  SECTIONS: 'sections', // Section pages
  PAGE: 'page', // Page routes
} as const;
```

#### Default Pages

```typescript
const DEFAULT_PAGES = {
  HOME: 'home',
  SECTIONS: 'sections',
  PAGE: 'page',
} as const;
```

## 🌐 useWebView Hook

### Import

```typescript
import {useWebView} from '../shared/hooks/use-web-view';
```

### API Reference

#### `navigateToWebUrl(path: string)`

Navigates to a URL within the current WebView or opens a new WebView screen.

**Parameters:**

- `path`: URL path to navigate to

**Behavior:**

1. If WebView is focused, navigates within the WebView
2. If WebView is not focused, opens a new WebView screen
3. Automatically constructs full URLs using the website domain

**Examples:**

```typescript
const {navigateToWebUrl} = useWebView();

// Navigate within WebView
navigateToWebUrl('/products');

// Opens new WebView screen if not focused
navigateToWebUrl('/cart');
```

#### `goBackInWebView()`

Handles back navigation within WebView or falls back to native navigation.

**Behavior:**

1. If WebView has history, goes back in WebView
2. If no WebView history, uses native navigation
3. If neither is available, shows warning

**Examples:**

```typescript
const {goBackInWebView} = useWebView();

// Handle back button press
const handleBackPress = () => {
  goBackInWebView();
};
```

#### `canGoBackInWebView(): boolean`

Checks if back navigation is possible in WebView or native navigation.

**Returns:**

- `true` if back navigation is possible
- `false` if no back navigation is available

**Examples:**

```typescript
const {canGoBackInWebView} = useWebView();

// Update back button state
const canGoBack = canGoBackInWebView();
```

#### `updateCurrentPath(path: string)`

Updates the current path and manages WebView navigation history.

**Parameters:**

- `path`: Current path to update

**Examples:**

```typescript
const {updateCurrentPath} = useWebView();

// Update path when WebView navigates
const handleNavigationStateChange = navState => {
  updateCurrentPath(navState.url);
};
```

#### `registerWebViewRef(key: string, ref: RefObject<WebView>)`

Registers a WebView reference for management.

**Parameters:**

- `key`: Unique identifier for the WebView
- `ref`: React ref to the WebView component

**Examples:**

```typescript
const {registerWebViewRef} = useWebView();
const webViewRef = useRef<WebView>(null);

useEffect(() => {
  registerWebViewRef('main-webview', webViewRef);
}, []);
```

#### `setCurrentWebViewRef(key: string)`

Sets the currently active WebView.

**Parameters:**

- `key`: Key of the WebView to set as current

**Examples:**

```typescript
const {setCurrentWebViewRef} = useWebView();

// Set current WebView when component focuses
useEffect(() => {
  setCurrentWebViewRef('main-webview');
}, []);
```

### WebView State Management

#### Current State Properties

```typescript
const {
  currentPath, // Current WebView path
  canGoBack, // Whether back navigation is possible
  isFocused, // Whether WebView is currently focused
  webviewNavigation, // Whether navigation is happening in WebView
  currentWebViewRef, // Reference to current WebView
} = useWebView();
```

#### State Updates

```typescript
const {
  setCanGoBack, // Update canGoBack state
  setIsFocused, // Update focus state
  updateCurrentPath, // Update current path
} = useWebView();
```

## 🔧 Integration Examples

### Complete Navigation Component

```typescript
import React from 'react';
import {useNavigate} from '../shared/hooks/use-navigate';
import {useWebView} from '../shared/hooks/use-web-view';

const NavigationComponent = () => {
  const {navigate, navigateToWeb} = useNavigate();
  const {navigateToWebUrl, goBackInWebView, canGoBackInWebView} = useWebView();

  const handleProductClick = (productId: string) => {
    // Smart navigation - will choose native or web
    navigateToWeb(`/products/${productId}`);
  };

  const handleLoginClick = () => {
    // Direct native navigation
    navigate('Login');
  };

  const handleBackPress = () => {
    // Smart back navigation
    goBackInWebView();
  };

  return (
    <div>
      <button onClick={() => handleProductClick('123')}>View Product</button>
      <button onClick={handleLoginClick}>Login</button>
      {canGoBackInWebView() && <button onClick={handleBackPress}>Back</button>}
    </div>
  );
};
```

### WebView Component with Navigation

```typescript
import React, {useRef, useEffect} from 'react';
import {WebView} from 'react-native-webview';
import {useWebView} from '../shared/hooks/use-web-view';

const WebViewComponent = () => {
  const webViewRef = useRef<WebView>(null);
  const {
    registerWebViewRef,
    setCurrentWebViewRef,
    updateCurrentPath,
    navigateToWebUrl,
  } = useWebView();

  useEffect(() => {
    // Register this WebView
    registerWebViewRef('main-webview', webViewRef);
    setCurrentWebViewRef('main-webview');
  }, []);

  const handleNavigationStateChange = navState => {
    updateCurrentPath(navState.url);
  };

  const handleMessage = event => {
    const {type, url} = JSON.parse(event.nativeEvent.data);

    if (type === 'navigate') {
      navigateToWebUrl(url);
    }
  };

  return (
    <WebView
      ref={webViewRef}
      source={{uri: 'https://example.com'}}
      onNavigationStateChange={handleNavigationStateChange}
      onMessage={handleMessage}
    />
  );
};
```

## 🐛 Troubleshooting

### Common Issues

#### 1. **Navigation Not Working**

```typescript
// Check if navigation is properly initialized
const {navigate} = useNavigate();

// Ensure route exists
console.log('Available routes:', ROUTES);
```

#### 2. **WebView Navigation Issues**

```typescript
// Check WebView registration
const {currentWebViewRef} = useWebView();
console.log('Current WebView ref:', currentWebViewRef?.current);
```

#### 3. **Route Mapping Problems**

```typescript
// Verify route mapping configuration
import {NATIVE_ROUTE_MAPPING} from '../app/config/config';
console.log('Route mappings:', NATIVE_ROUTE_MAPPING);
```

### Debug Logging

All navigation operations are logged with detailed information. Check the console for:

- Navigation initiation
- Route resolution
- WebView state changes
- Error messages

---

This documentation covers the main navigation hooks. For more specific use cases or advanced patterns, refer to the other navigation documentation sections.
