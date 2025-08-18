# Navigation System Overview

## 🎯 Introduction

The Fynd Commerce App uses a hybrid navigation system that seamlessly integrates native React Native screens with WebView content. This approach allows us to leverage the performance and native feel of React Native while maintaining the flexibility of web-based content delivery.

## 🏗️ Architecture Principles

### 1. **Hybrid Navigation Model**

- **Native Screens**: Authentication, core app functionality, and performance-critical features
- **WebView Content**: Dynamic content, product catalogs, and frequently updated sections
- **Seamless Integration**: Users can navigate between native and web content without noticing the difference

### 2. **URL-First Approach**

- All navigation is URL-based, even for native screens
- Web URLs can be mapped to native screens for better performance
- Consistent navigation experience across the app

### 3. **Type Safety**

- Full TypeScript support for all navigation operations
- Compile-time route validation
- IntelliSense support for route names and parameters

## 🧩 Core Components

### 1. **Root Router** (`src/navigation/routes/root-router.tsx`)

- Main navigation container
- Handles authentication flow
- Manages initial route determination
- Provides FPI client to global scope for debugging

### 2. **Stack Router** (`src/navigation/routes/stack-router.tsx`)

- Secondary navigation for authenticated users
- Contains WebView and Section Page screens
- Handles nested navigation within the authenticated flow

### 3. **WebView Provider** (`src/shared/providers/web-view-provider.tsx`)

- Manages multiple WebView instances
- Handles WebView navigation history
- Provides WebView-specific navigation methods
- Manages focus states and navigation stack

### 4. **Navigation Hooks**

- `useNavigate`: Main navigation utility
- `useNavigationTracker`: Route change tracking
- `useWebView`: WebView-specific operations

## 🎨 Navigation Types

### 1. **Native Navigation**

```typescript
// Direct navigation to native screens
navigate('Login');
navigate('Register');
navigate('ForgotPassword');
```

### 2. **WebView Navigation**

```typescript
// Navigation within WebView
navigateToWebUrl('/products');
navigateToWebUrl('/cart');
```

### 3. **Hybrid Navigation**

```typescript
// Smart navigation that chooses native or web
navigateToWeb('/auth/login'); // Maps to native Login screen
navigateToWeb('/products/123'); // Opens in WebView
```

## 🔧 Configuration System

### 1. **Route Keys** (`src/app/constants/route-keys.ts`)

```typescript
export const ROUTES = {
  LOGIN: 'Login',
  WEB_VIEW: 'WebView',
  FORGOT_PASSWORD: 'ForgotPassword',
  REGISTER: 'Register',
  HOME: 'Home',
  SECTION_PAGE: 'SectionPage',
} as const;
```

### 2. **Native Route Mapping** (`src/app/config/config.ts`)

```typescript
export const NATIVE_ROUTE_MAPPING = {
  'auth/login': {
    name: ROUTES.LOGIN,
    clearStack: true,
    navigationPath: [ROUTES.LOGIN],
    pageType: 'custom_page',
  },
  // ... more mappings
};
```

## 🚀 Key Features

### 1. **Smart URL Routing**

- Automatic detection of native vs web routes
- Configurable route mapping
- Fallback to WebView for unmapped routes

### 2. **Navigation History Management**

- WebView-specific history tracking
- Proper back button handling
- Stack management for complex navigation flows

### 3. **Performance Optimization**

- Lazy loading of WebView content
- Memoized navigation operations
- Efficient route change detection

### 4. **Developer Experience**

- Comprehensive logging and debugging
- Type-safe navigation operations
- Clear separation of concerns

## 🔍 Debugging and Monitoring

### 1. **Navigation Logging**

- All navigation operations are logged
- Route change tracking
- Performance metrics

### 2. **WebView Debugging**

- FPI client exposed to global scope
- WebView state monitoring
- Navigation stack inspection

### 3. **Error Handling**

- Graceful fallbacks for navigation errors
- Clear error messages
- Recovery mechanisms

## 📱 Platform Considerations

### iOS

- Native navigation gestures
- WebView performance optimization
- Memory management for multiple WebViews

### Android

- Back button handling
- WebView configuration
- Navigation state preservation

## 🔮 Future Enhancements

1. **Deep Linking**: Enhanced deep linking support
2. **Analytics**: Advanced navigation analytics
3. **Performance**: Further optimization of WebView loading
4. **Accessibility**: Improved navigation accessibility features

---

This overview provides the foundation for understanding the navigation system. For detailed implementation guides, refer to the specific documentation sections.
