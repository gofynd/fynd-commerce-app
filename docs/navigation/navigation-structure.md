# Navigation Structure Documentation

This document explains the navigation structure and hierarchy in the Fynd Commerce App, including route definitions, navigation types, and the overall architecture.

## 🎯 Overview

The navigation structure is built using React Navigation and follows a hierarchical pattern with:

- **Root Router**: Main navigation container with authentication flow
- **Stack Router**: Secondary navigation for authenticated users
- **Route Types**: TypeScript definitions for type safety
- **Navigation Hierarchy**: Clear separation of concerns

## 🏗️ Navigation Hierarchy

### 1. **Root Router** (`src/navigation/routes/root-router.tsx`)

The main navigation container that handles the app's primary navigation flow.

```typescript
export default function RootRouter(): React.JSX.Element {
  const [initialRoute, setInitialRoute] = useState<
    keyof RootStackParamList | ''
  >('');
  const {fpi} = useFpi();

  // Determine initial route based on authentication
  useEffect(() => {
    setInitialRoute(ROUTES.HOME);
  }, []);

  return (
    <NavigationContainer ref={navigationRef}>
      <WebViewProvider>
        <Stack.Navigator initialRouteName={initialRoute}>
          <Stack.Screen name={ROUTES.REGISTER} component={RegisterPage} />
          <Stack.Screen name={ROUTES.LOGIN} component={LoginPage} />
          <Stack.Screen name={ROUTES.HOME} component={StackNavigator} />
          <Stack.Screen
            name={ROUTES.FORGOT_PASSWORD}
            component={forgotPassword}
          />
        </Stack.Navigator>
      </WebViewProvider>
    </NavigationContainer>
  );
}
```

### 2. **Stack Router** (`src/navigation/routes/stack-router.tsx`)

Secondary navigation for authenticated users, containing WebView and Section Page screens.

```typescript
function StackNavigator() {
  return (
    <Stack.Navigator screenOptions={{headerShown: false}}>
      <Stack.Screen name={ROUTES.WEB_VIEW} component={WebViewScreen} />
      <Stack.Screen name={ROUTES.SECTION_PAGE} component={SectionPage} />
    </Stack.Navigator>
  );
}
```

## 📋 Route Definitions

### Route Keys (`src/app/constants/route-keys.ts`)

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

### Root Stack Types (`src/navigation/types/root-router.type.ts`)

```typescript
import {NavigatorScreenParams} from '@react-navigation/native';
import {ROUTES} from '../../app/constants/route-keys';
import {StackParamList} from './stack-router.type';

export type RootStackParamList = {
  [ROUTES.LOGIN]: undefined;
  [ROUTES.HOME]: NavigatorScreenParams<StackParamList>;
  [ROUTES.FORGOT_PASSWORD]: undefined;
  [ROUTES.REGISTER]: undefined;
};
```

### Stack Types (`src/navigation/types/stack-router.type.ts`)

```typescript
import {ROUTES} from '../../app/constants/route-keys';

export type StackParamList = {
  [ROUTES.WEB_VIEW]: {
    initialUrl?: string;
  };
  [ROUTES.SECTION_PAGE]: undefined;
};
```

## 🎨 Navigation Flow

### 1. **App Launch Flow**

![App Launch Flow](../images/app-launch.png)

### 2. **Authentication Flow**

![Authentication Flow](../images/athentication.png)

### 3. **Navigation Decision Flow**

![Navigation Decision Flow](../images/native-navigation.png)

## 🔧 Navigation Components

### 1. **Navigation Container**

```typescript
<NavigationContainer ref={navigationRef}>
  <WebViewProvider>{/* Navigation structure */}</WebViewProvider>
</NavigationContainer>
```

### 2. **Stack Navigator**

```typescript
<Stack.Navigator initialRouteName={initialRoute} screenOptions={screenOptions}>
  {/* Screen definitions */}
</Stack.Navigator>
```

### 3. **Screen Components**

```typescript
// Authentication screens
<Stack.Screen name={ROUTES.LOGIN} component={LoginPage} />
<Stack.Screen name={ROUTES.REGISTER} component={RegisterPage} />
<Stack.Screen name={ROUTES.FORGOT_PASSWORD} component={forgotPassword} />

// Main app screens
<Stack.Screen name={ROUTES.HOME} component={StackNavigator} />
```

## 🎯 Screen Types

### 1. **Authentication Screens**

- **Login**: User authentication with OTP/password
- **Register**: User registration
- **Forgot Password**: Password recovery

### 2. **Main App Screens**

- **Home**: Main navigation container
- **WebView**: Web content display
- **Section Page**: Native content with theme data

## 🔄 Navigation State Management

### 1. **Navigation Reference**

```typescript
export const navigationRef = createNavigationContainerRef<RootStackParamList>();
```

### 2. **State Tracking**

```typescript
const [initialRoute, setInitialRoute] = useState<keyof RootStackParamList | ''>(
  '',
);
```

### 3. **Route Change Detection**

```typescript
useEffect(() => {
  const unsubscribe = navigationRef.addListener('state', () => {
    const currentRoute = navigationRef.getCurrentRoute();
    // Handle route changes
  });

  return unsubscribe;
}, []);
```

## 🧭 Navigation Patterns

### 1. **Simple Navigation**

```typescript
// Navigate to a screen
navigate('Login');

// Navigate with parameters
navigate('WebView', {initialUrl: 'https://example.com'});
```

### 2. **Nested Navigation**

```typescript
// Navigate to nested screen
navigate(['Home', 'WebView'], {initialUrl: 'https://example.com'});
```

### 3. **Navigation Reset**

```typescript
// Reset navigation stack
navigationReset('Login');
```

### 4. **Web Navigation**

```typescript
// Smart web navigation
navigateToWeb('/auth/login'); // Maps to native Login
navigateToWeb('/products/123'); // Opens in WebView
```

## 🔧 Configuration

### 1. **Screen Options**

```typescript
const screenOptions = {
  headerShown: false,
};
```

### 2. **Navigation Options**

```typescript
// Per-screen options
<Stack.Screen
  name={ROUTES.LOGIN}
  component={LoginPage}
  options={{
    headerShown: false,
    gestureEnabled: false,
  }}
/>
```

### 3. **WebView Provider Integration**

```typescript
<WebViewProvider>
  <Stack.Navigator>{/* Navigation structure */}</Stack.Navigator>
</WebViewProvider>
```

## 🎨 Navigation Styling

### 1. **Header Configuration**

```typescript
// Global header configuration
const screenOptions = {
  headerShown: false,
  headerStyle: {
    backgroundColor: '#ffffff',
  },
  headerTintColor: '#000000',
};
```

### 2. **Transition Animations**

```typescript
// Custom transition animations
const screenOptions = {
  animation: 'slide_from_right',
  animationDuration: 300,
};
```

### 3. **Gesture Handling**

```typescript
// Gesture configuration
const screenOptions = {
  gestureEnabled: true,
  gestureDirection: 'horizontal',
};
```

## 🔍 Debugging and Monitoring

### 1. **Navigation Logging**

```typescript
Logger.debug(TAG, 'Navigation state changed', {
  previousRoute: lastRouteNameRef.current,
  currentRoute: currentRoute.name,
});
```

### 2. **Route Tracking**

```typescript
// Track navigation events
const onRouteChange = useCallback(async (route: NavigationRoute) => {
  Logger.info(TAG, 'Route change detected', {
    routeName: route.name,
    hasPageValue: !!route.params?.pageValue,
  });
}, []);
```

### 3. **State Inspection**

```typescript
// Inspect current navigation state
const currentRoute = navigationRef.getCurrentRoute();
console.log('Current route:', currentRoute);
```

## 🐛 Troubleshooting

### Common Issues

#### 1. **Navigation Not Working**

```typescript
// Check navigation reference
if (!navigationRef.isReady()) {
  console.log('Navigation not ready');
  return;
}

// Check route existence
const availableRoutes = Object.values(ROUTES);
console.log('Available routes:', availableRoutes);
```

#### 2. **Type Errors**

```typescript
// Ensure proper typing
import {RootStackParamList} from '../types/root-router.type';
import {StackParamList} from '../types/stack-router.type';

// Use typed navigation
const navigation = useNavigation<StackNavigationProp<RootStackParamList>>();
```

#### 3. **WebView Integration Issues**

```typescript
// Check WebView provider
const {currentWebViewRef} = useWebView();
console.log('WebView ref:', currentWebViewRef?.current);
```

### Debug Tools

```typescript
// Enable navigation debugging
const debugNavigation = () => {
  console.log('Navigation ref ready:', navigationRef.isReady());
  console.log('Current route:', navigationRef.getCurrentRoute());
  console.log('Navigation state:', navigationRef.getState());
};
```

## 🚀 Best Practices

### 1. **Route Organization**

- Keep routes organized by feature
- Use consistent naming conventions
- Document route purposes

### 2. **Type Safety**

- Use TypeScript for all navigation types
- Define proper parameter types
- Avoid `any` types in navigation

### 3. **Performance**

- Minimize navigation stack depth
- Use proper screen options
- Implement proper cleanup

### 4. **Testing**

- Test navigation flows
- Mock navigation in tests
- Verify route parameters

---

This documentation covers the navigation structure. For more specific implementation details, refer to the navigation hooks documentation and WebView integration guides.
