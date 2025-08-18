# Navigation System Documentation

This document provides comprehensive documentation for the navigation system in the Fynd Commerce App. The navigation system is built on React Navigation and provides seamless integration between native screens and WebView content.

## 📚 Table of Contents

1. [Overview](./overview.md) - High-level architecture and concepts
2. [Navigation Structure](./navigation-structure.md) - Route definitions and navigation hierarchy
3. [WebView Integration](./webview-integration.md) - How WebView and native navigation work together
4. [Navigation Hooks](./navigation-hooks.md) - Detailed documentation of navigation hooks
5. [Route Configuration](./route-configuration.md) - How to configure native route mappings
6. [Adding Native Pages](./adding-native-pages.md) - Step-by-step guide for adding new native pages
7. [Navigation Tracking](./navigation-tracking.md) - Route change tracking and analytics
8. [Best Practices](./best-practices.md) - Guidelines and patterns for navigation

## 🚀 Quick Start

### Basic Navigation

```typescript
import {useNavigate} from '../shared/hooks/use-navigate';

const MyComponent = () => {
  const {navigate, navigateToWeb, navigationReset} = useNavigate();

  // Navigate to a native screen
  navigate('Login');

  // Navigate to web URL (with native fallback)
  navigateToWeb('/products/123');

  // Reset navigation stack
  navigationReset('Home');
};
```

### WebView Navigation

```typescript
import {useWebView} from '../shared/hooks/use-web-view';

const WebViewComponent = () => {
  const {navigateToWebUrl, goBackInWebView} = useWebView();

  // Navigate within WebView
  navigateToWebUrl('/cart');

  // Go back in WebView history
  goBackInWebView();
};
```

## 🏗️ Architecture Overview

The navigation system consists of several key components:

- **Root Router**: Main navigation container with authentication flow
- **Stack Router**: Secondary navigation for authenticated users
- **WebView Provider**: Manages WebView instances and navigation
- **Navigation Hooks**: Utilities for navigation operations
- **Route Mapping**: Configuration for URL-to-native route mapping

## 🔧 Key Features

- **Hybrid Navigation**: Seamless switching between native and WebView screens
- **URL Mapping**: Automatic routing of web URLs to native screens
- **Navigation Tracking**: Comprehensive logging and analytics
- **Type Safety**: Full TypeScript support with typed routes
- **Performance**: Optimized navigation with proper memoization

## 📖 Next Steps

Start with the [Overview](./overview.md) to understand the basic concepts, then dive into specific areas based on your needs:

- **Developers**: Focus on [Navigation Hooks](./navigation-hooks.md) and [Route Configuration](./route-configuration.md)
- **Architects**: Review [Navigation Structure](./navigation-structure.md) and [WebView Integration](./webview-integration.md)
- **QA/Testing**: Check [Navigation Tracking](./navigation-tracking.md) for debugging and monitoring

---

For questions or issues, please refer to the troubleshooting section in each document or create an issue in the repository.
