import React from 'react';
import {render, renderHook, RenderOptions} from '@testing-library/react-native';
import {Provider} from 'react-redux';
import {configureStore} from '@reduxjs/toolkit';
import {ThemeProvider} from '../shared/providers/theme-provider';
import {FpiProvider} from '../shared/providers/fpi-provider';
import 'react-native-url-polyfill/auto';
// ============================================================================
// COMMON MOCKS - These should be imported in jest.setup.js
// ============================================================================

// Mock Logger
export const mockLogger = {
  debug: jest.fn(),
  info: jest.fn(),
  warn: jest.fn(),
  error: jest.fn(),
};

// Mock FPIClient
export const mockFPIClient = {
  executeGQL: jest.fn(),
  store: {},
  getters: {
    THEME: jest.fn(),
    CUSTOM_VALUE: jest.fn(),
  },
  dispatch: jest.fn(),
  custom: {},
  catalog: {
    getProducts: jest.fn(),
  },
  auth: {
    login: jest.fn(),
  },
  subscribe: jest.fn(),
  unsubscribe: jest.fn(),
  getState: jest.fn(),
  setState: jest.fn(),
  reset: jest.fn(),
  destroy: jest.fn(),
  isReady: jest.fn(),
  ready: jest.fn(),
  error: jest.fn(),
  success: jest.fn(),
  warning: jest.fn(),
  info: jest.fn(),
  debug: jest.fn(),
} as any; // Use type assertion to bypass strict typing in tests

// Mock Theme Data
export const mockTheme = {
  color: {
    primaryColor: '#007bff',
    secondaryColor: '#6c757d',
    accentColor: '#17a2b8',
    linkColor: '#007bff',
    bgColor: '#ffffff',
    pageBackground: '#f8f9fa',
    themeAccent: '#e7dbc2',
    textHeading: '#000000',
    textBody: '#333333',
    textLabel: '#666666',
    textSecondary: '#999999',
    buttonPrimary: '#007bff',
    buttonSecondary: '#6c757d',
    buttonLink: '#28a745',
    saleBadgeBackground: '#ff6600',
    saleBadgeText: '#ff6600',
    saleDiscountText: '#cc0000',
    saleTimer: '#ff6600',
    headerBackground: '#f3f3ed',
    headerNav: '#261a1a',
    headerIcon: '#261a1a',
    footerBackground: '#2c231e',
    footerBottomBackground: '#1a1a1a',
    footerHeadingText: '#444444',
    footerBodyText: '#888888',
    footerIcon: '#888888',
    dialogBackground: '#ffffff',
    overlay: '#14130e',
    dividerStokes: '#dee2e6',
    highlightColor: '#a7a7f8',
    successBackground: '#c2dbc9',
    successText: '#00ff00',
    errorBackground: '#e6d5d5',
    errorText: '#ff0000',
    informationBackground: '#e3f2fd',
    informationText: '#0066cc',
    themeAccentD1: '#d4c7a8',
    themeAccentD2: '#c1b394',
    themeAccentD3: '#ae9f80',
    themeAccentD4: '#9b8b6c',
    themeAccentD5: '#887758',
    themeAccentL1: '#eae4d1',
    themeAccentL2: '#ededd6',
    themeAccentL3: '#f0f0db',
    themeAccentL4: '#f3f3e0',
    themeAccentL5: '#f6f6e5',
    buttonPrimaryL1: '#3399ff',
    buttonPrimaryL3: '#66b3ff',
    buttonLinkL1: '#5cb85c',
    buttonLinkL2: '#7bc67b',
    white: '#ffffff',
    dustyGray: '#999999',
    gray: '#6c757d',
    mako: '#444444',
    mako2: '#555555',
    black: '#000000',
    iron: '#d1d1d1',
    lightGray: '#f8f9fa',
  },
  typography: {
    fontSize: {
      xs: 12,
      sm: 14,
      base: 16,
      md: 18,
      lg: 20,
      xl: 24,
      xxl: 28,
      heading: 32,
    },
    fontWeight: {
      regular: '400',
      medium: '500',
      bold: '700',
    },
    lineHeight: {
      xs: 16,
      sm: 18,
      base: 20,
      md: 22,
      lg: 24,
      xl: 28,
      xxl: 32,
      heading: 36,
      tight: 1.2,
      normal: 1.5,
      relaxed: 1.8,
    },
    letterSpacing: {
      xs: 0.1,
      sm: 0.15,
      base: 0.2,
      md: 0.25,
      lg: 0.3,
      xl: 0.35,
      xxl: 0.4,
      heading: 0.5,
      tight: -0.5,
      normal: 0,
      wide: 0.5,
    },
    fontFamily: {
      regular: 'System',
      medium: 'System',
      bold: 'System',
    },
  },
  spacing: {
    none: 0,
    xs: 4,
    sm: 8,
    md: 16,
    base: 16,
    lg: 24,
    xl: 32,
    xxl: 48,
    xxxl: 64,
  },
  radius: {
    button: 8,
    badge: 4,
    image: 12,
  },
  layout: {
    productImgAspectRatio: 1.5,
  },
};

// Mock Theme Configuration
export const mockThemeConfig = {
  config: {
    list: [
      {
        name: 'default-theme',
        global_config: {
          static: {
            props: {
              palette: {
                general_setting: {
                  button: {
                    button_primary: '#4e3f09',
                    button_secondary: '#ffffff',
                    button_link: '#b1655b',
                  },
                  text: {
                    text_heading: '#26201a',
                    text_body: '#3c3131',
                    text_label: '#7d7676',
                  },
                  theme: {
                    theme_accent: '#e7dbc2',
                    page_background: '#f8f8f8',
                  },
                  header: {
                    header_background: '#f3f3ed',
                    header_nav: '#261a1a',
                  },
                  footer: {
                    footer_background: '#2c231e',
                    footer_heading_text: '#d9d9d9',
                  },
                  shape: {
                    button_radius: '8px',
                    badge_radius: '4px',
                    image_radius: '12px',
                    product_img_aspect_ratio: 0.75,
                  },
                },
                advance_setting: {
                  overlay_popup: {
                    dialog_backgroung: '#ffffff',
                    overlay: '#14130e',
                  },
                  user_alerts: {
                    success_background: '#c2dbc9',
                    error_background: '#e6d5d5',
                    success_text: '#1c958f',
                    error_text: '#b24141',
                  },
                  divider_stroke_highlight: {
                    divider_strokes: '#d4d1d1',
                  },
                  highlight: {
                    highlight_color: '#a7a7f8',
                  },
                },
              },
            },
          },
        },
      },
    ],
    current: 'default-theme',
  },
  font: {
    fontFamily: {
      regular: 'System',
      medium: 'System',
      bold: 'System',
    },
  },
};

// Mock Translation Function
export const mockTranslationFunction = jest.fn(
  (key: string, variables?: Record<string, any>) => {
    const translations: Record<string, string> = {
      'common.welcome': 'Welcome',
      'common.delivery_by': `Delivery by ${variables?.date || ''}`,
      'auth.login.login_to_shop': 'Login to Shop',
      'common.welcome_back': `Welcome back, ${variables?.name || ''}!`,
      'common.submit': 'Submit',
      'common.save': 'Save',
      'resource.auth.login.get_otp': 'Get OTP',
      'resource.auth.login.terms_of_service': 'Terms of Service',
      'resource.auth.login.password': 'Password',
      'resource.auth.login.email_or_phone': 'Email or Phone',
      'resource.auth.login.login_caps': 'LOGIN',
      'resource.auth.login.forgot_password': 'Forgot Password?',
      'resource.common.password_message':
        'Password must be at least 8 characters and contain at least 1 letter, 1 number and 1 special character',
      'resource.common.enter_valid_username': 'Enter a valid username',
      'resource.common.enter_valid_phone_number': 'Enter valid phone number',
      'resource.auth.login.privacy_policy': 'Privacy Policy',
      'resource.localization.verify_account': 'Verify your account',
      'resource.common.resend_otp': 'Resend OTP',
    };

    return translations[key] || key;
  },
);

// Mock useTranslation Hook
export const mockUseTranslation = {
  t: mockTranslationFunction,
  i18n: {} as any,
  ready: true,
};

// ============================================================================
// TEST HELPERS
// ============================================================================

// Create a mock Redux store
export const createMockStore = (initialState = {}) => {
  return configureStore({
    reducer: {
      theme: (state = initialState, _action) => state,
    },
    preloadedState: {
      theme: initialState,
    },
  });
};

// Custom render function with providers
interface CustomRenderOptions extends Omit<RenderOptions, 'wrapper'> {
  themeProvider?: boolean;
  fpiProvider?: boolean;
  reduxProvider?: boolean;
  fpiClient?: any;
  store?: any;
}

export const customRender = (
  ui: React.ReactElement,
  options: CustomRenderOptions = {},
) => {
  const {
    themeProvider = true,
    fpiProvider = false,
    reduxProvider = false,
    fpiClient = mockFPIClient,
    store = createMockStore(),
    ...renderOptions
  } = options;

  const Wrapper: React.FC<{children: React.ReactNode}> = ({children}) => {
    let content = children;

    let wrapper = <>{content}</>;

    // Wrap with FPI Provider if needed

    // Wrap with Theme Provider if needed
    if (themeProvider) {
      wrapper = <ThemeProvider>{wrapper}</ThemeProvider>;
    }

    if (reduxProvider) {
      wrapper = <Provider store={store}>{wrapper}</Provider>;
    }

    if (fpiProvider) {
      wrapper = <FpiProvider fpiClient={fpiClient}>{wrapper}</FpiProvider>;
    }

    // Wrap with Redux Provider if needed
    return wrapper;
  };

  return render(ui, {wrapper: Wrapper, ...renderOptions});
};

// Custom hook render function with all providers enabled by default
export const customHookRender = <TProps, TResult>(
  hook: (props: TProps) => TResult,
  options: Omit<RenderOptions, 'wrapper'> & {
    fpiClient?: any;
    store?: any;
    initialProps?: TProps;
  } = {},
) => {
  const {
    fpiClient = mockFPIClient,
    store = createMockStore(),
    initialProps,
    ...renderOptions
  } = options;

  const Wrapper: React.FC<{children: React.ReactNode}> = ({children}) => {
    return (
      <Provider store={store}>
        <FpiProvider fpiClient={fpiClient}>
          <ThemeProvider>{children}</ThemeProvider>
        </FpiProvider>
      </Provider>
    );
  };

  return renderHook(hook, {wrapper: Wrapper, initialProps, ...renderOptions});
};

// Test wrapper components for different scenarios
export const TestWrapper: React.FC<{children: React.ReactNode}> = ({
  children,
}) => <ThemeProvider>{children}</ThemeProvider>;

export const TestWrapperWithFPI: React.FC<{
  children: React.ReactNode;
  fpiClient?: any;
}> = ({children, fpiClient = mockFPIClient}) => (
  <FpiProvider fpiClient={fpiClient}>
    <ThemeProvider>{children}</ThemeProvider>
  </FpiProvider>
);

export const TestWrapperWithRedux: React.FC<{
  children: React.ReactNode;
  store?: any;
}> = ({children, store = createMockStore()}) => (
  <Provider store={store}>
    <ThemeProvider>{children}</ThemeProvider>
  </Provider>
);

export const TestWrapperWithFPIAndRedux: React.FC<{
  children: React.ReactNode;
}> = ({children}) => (
  <Provider store={createMockStore()}>
    <FpiProvider fpiClient={mockFPIClient}>
      <ThemeProvider>{children}</ThemeProvider>
    </FpiProvider>
  </Provider>
);

// Mock icon component for testing
export const MockIcon = () => <div data-testid="mock-icon">Icon</div>;

// ============================================================================
// UTILITY FUNCTIONS
// ============================================================================

// Reset all mocks
export const resetAllMocks = () => {
  jest.clearAllMocks();
  mockLogger.debug.mockClear();
  mockLogger.info.mockClear();
  mockLogger.warn.mockClear();
  mockLogger.error.mockClear();
  mockFPIClient.executeGQL.mockClear();
  mockFPIClient.getters.THEME.mockClear();
  mockTranslationFunction.mockClear();
};

// Setup common mocks for a test
export const setupCommonMocks = () => {
  resetAllMocks();

  // Setup default mock implementations
  mockFPIClient.executeGQL.mockResolvedValue({data: {}});
  mockFPIClient.getters.THEME.mockReturnValue(mockThemeConfig);

  // Setup navigation mocks
  const {useNavigation, useRoute} = require('@react-navigation/native');
  useNavigation.mockReturnValue({
    navigate: mockedNavigate,
    goBack: mockedGoBack,
    reset: mockedReset,
    push: mockedPush,
    pop: jest.fn(),
    replace: jest.fn(),
    dispatch: jest.fn(),
  });
  useRoute.mockReturnValue({
    name: 'TestScreen',
    params: {},
  });
};

// Create mock props for different components
export const createMockProps = {
  applicationContext: {
    applicationID: 'test-app-id',
    applicationToken: 'test-token',
    domain: 'https://test-domain.com',
  },
  button: {
    title: 'Test Button',
    onPress: jest.fn(),
  },
  text: {
    children: 'Test Text',
  },
};

export const mockedNavigate = jest.fn();
export const mockedGoBack = jest.fn();
export const mockedReset = jest.fn();
export const mockedPush = jest.fn();

// ============================================================================
// TYPE DEFINITIONS
// ============================================================================

export type MockLogger = typeof mockLogger;
export type MockFPIClient = typeof mockFPIClient;
export type MockTheme = typeof mockTheme;
export type MockThemeConfig = typeof mockThemeConfig;
export type MockTranslationFunction = typeof mockTranslationFunction;
export type MockUseTranslation = typeof mockUseTranslation;
