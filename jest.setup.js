/* eslint-env jest */
import '@testing-library/jest-native/extend-expect';
import 'react-native-gesture-handler/jestSetup';
// Include this section for mocking react-native-reanimated
require('react-native-reanimated').setUpTests();

// Silence the warning: Animated: `useNativeDriver` is not supported because the native animated module is missing
import {jest} from '@jest/globals';

jest.mock('react-native-screens', () => ({
  ...jest.requireActual('react-native-screens'),
  enableScreens: jest.fn(),
}));

global.IS_REACT_ACT_ENVIRONMENT = true;
import {mockFPIClient} from './src/__tests__/test-utils';
// Mock Logger
jest.mock('./src/shared/utils/logger', () => ({
  debug: jest.fn(),
  info: jest.fn(),
  warn: jest.fn(),
  error: jest.fn(),
}));

// Mock FPIClient
jest.mock('fdk-store', () => {
  return jest.fn().mockImplementation(() => ({
    client: mockFPIClient,
  }));
});

// Mock i18n with centralized translation function
jest.mock('react-i18next', () => ({
  useTranslation: () => ({
    t: jest.fn((key, variables) => {
      const translations = {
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
        'resource.app.intializing': 'Initializing...',
        'resource.app.intializing_error': 'Failed to initialize app',
      };

      return translations[key] || key;
    }),
    i18n: {},
    ready: true,
  }),
}));

// Mock gesture-handler
jest.mock('react-native-gesture-handler', () => {
  const View = require('react-native/Libraries/Components/View/View');
  return {
    ...View,
    ScrollView: View,
    PanGestureHandler: ({children}) => children,
    GestureHandlerRootView: ({children}) => children,
    State: {},
  };
});

// Mock react-hook-form
jest.mock('react-hook-form', () => {
  const actual = jest.requireActual('react-hook-form');
  return {
    ...actual,
    useForm: () => ({
      control: {},
      handleSubmit: fn => () =>
        fn({
          username: 'test@example.com',
          phone: {countryCode: '91', mobile: '9999999999', isValidNumber: true},
          password: 'Valid@123',
        }),
      setValue: jest.fn(),
      watch: jest.fn(field => {
        if (field === 'username') {
          return 'test@example.com';
        }
        if (field === 'password') {
          return 'Valid@123';
        }
        if (field === 'phone') {
          return {countryCode: '91', mobile: '9999999999', isValidNumber: true};
        }
        return '';
      }),
      setError: jest.fn(),
      clearErrors: jest.fn(),
      formState: {
        errors: {
          root: {message: 'Login failed'},
        },
      },
      reset: jest.fn(),
      register: jest.fn(),
    }),
    Controller: ({render}) =>
      render({
        field: {
          onChange: jest.fn(),
          onBlur: jest.fn(),
          value: '',
        },
        fieldState: {error: null},
      }),
  };
});

jest.mock('react-native-keyboard-controller', () => {
  const React = require('react');
  const {View, ScrollView} = require('react-native');

  return {
    KeyboardProvider: ({children}) => children,
    useKeyboardController: () => ({
      enabled: true,
      setEnabled: jest.fn(),
    }),
    useKeyboardAnimation: () => ({
      height: {value: 0},
      progress: {value: 0},
    }),
    useKeyboardHandler: () => jest.fn(),
    useReanimatedKeyboardAnimation: () => ({
      height: {value: 0},
      progress: {value: 0},
    }),
    KeyboardEvents: {
      addListener: jest.fn(),
      removeListener: jest.fn(),
    },
    KeyboardAwareScrollView: React.forwardRef((props, ref) =>
      React.createElement(ScrollView, {
        ...props,
        ref,
        testID: 'container-keyboard-aware-scroll-view',
      }),
    ),
    KeyboardAvoidingView: React.forwardRef((props, ref) =>
      React.createElement(View, {...props, ref}),
    ),
  };
});

jest.mock('react-native-country-picker-modal', () => {
  return {
    __esModule: true,
    getCallingCode: jest.fn(() => Promise.resolve('91')),
    // You can optionally mock the default component if you're using <CountryPicker />
    default: () => null,
  };
});

jest.mock('react-native/Libraries/Interaction/InteractionManager', () => ({
  runAfterInteractions: cb => cb && cb(),
  createInteractionHandle: jest.fn(() => 1),
  clearInteractionHandle: jest.fn(),
}));

jest.mock('@react-navigation/native', () => {
  const actualNav = jest.requireActual('@react-navigation/native');
  return {
    ...actualNav,
    useNavigation: () => ({
      navigate: jest.fn(),
      goBack: jest.fn(),
    }),
    useRoute: () => ({
      name: 'MockedRoute',
      key: 'MockedKey',
      params: {}, // add mock params if used
    }),
  };
});

jest.mock('@react-navigation/stack', () => {
  const React = require('react');
  return {
    createStackNavigator: () => ({
      Navigator: ({children}) => <>{children}</>,
      Screen: ({children}) => <>{children()}</>,
    }),
  };
});

jest.mock('react-native-toast-message', () => ({
  show: jest.fn(),
  hide: jest.fn(),
  BaseToast: <></>,
  ErrorToast: <></>,
}));

jest.spyOn(global.console, 'log').mockImplementation(() => {});

// Mock FastImage
jest.mock('@d11/react-native-fast-image', () => {
  const React = require('react');
  const {Image} = require('react-native');

  const FastImage = React.forwardRef((props, ref) =>
    React.createElement(Image, {...props, ref}),
  );

  FastImage.resizeMode = {
    contain: 'contain',
    cover: 'cover',
    stretch: 'stretch',
    center: 'center',
  };

  return {
    __esModule: true,
    default: FastImage,
    resizeMode: FastImage.resizeMode,
  };
});

jest.mock('react-native-url-polyfill', () => ({
  URL: jest.fn((url, base) => {
    return {
      href: base ? `${base}/${url}` : url,
      hostname: 'inline.mocked.com',
      pathname: url,
    };
  }),
  URLSearchParams: jest.fn(() => ({
    get: jest.fn(() => 'inlineMockValue'),
  })),
  setupURLPolyfill: jest.fn(),
}));

jest.mock('react-native-bootsplash', () => {
  return {
    hide: jest.fn().mockResolvedValue(),
    isVisible: jest.fn().mockResolvedValue(false),
    useHideAnimation: jest.fn().mockReturnValue({
      container: {},
      logo: {source: 0},
      brand: {source: 0},
    }),
  };
});

jest.mock('react-native-safe-area-context', () => ({
  SafeAreaView: ({children}) => children,
  SafeAreaProvider: ({children}) => children,
}));

// Mock react-redux
jest.mock('react-redux', () => ({
  Provider: ({children}) => children,
  useSelector: jest.fn(),
  useDispatch: jest.fn(),
}));

// Add Toast mock
jest.mock('react-native-toast-message', () => {
  const React = require('react');
  const {View, Text} = require('react-native');
  return function MockRootRouter() {
    return (
      <View testID="toast-component">
        <Text>toast-component</Text>
      </View>
    );
  };
});

// Mock react-native-config
jest.mock('react-native-config', () => ({
  APPLICATION_ID: 'test-application-id',
  APPLICATION_TOKEN: 'test-token',
  DOMAIN: 'https://test-domain.com',
}));

// Mock react-native-country-picker-modal
jest.mock('react-native-country-picker-modal', () => {
  const {View, Text} = require('react-native');
  return {
    __esModule: true,
    default: ({onSelect, countryCode, theme}) => (
      <View testID="mock-country-picker">
        <Text testID="mock-country-code">{countryCode}</Text>
        <Text testID="mock-country-theme">{JSON.stringify(theme)}</Text>
        <View
          testID="mock-country-select-button"
          onPress={() => onSelect({cca2: 'US', name: 'United States'})}>
          <Text>Select Country</Text>
        </View>
      </View>
    ),
    getCallingCode: jest.fn().mockResolvedValue('1'),
  };
});

// Mock google-libphonenumber
jest.mock('google-libphonenumber', () => ({
  PhoneNumberUtil: {
    getInstance: jest.fn(() => ({
      parse: jest.fn((number, country) => ({
        toString: () => `+${country}${number}`,
      })),
      isValidNumber: jest.fn(parsed => {
        // Mock validation logic
        const number = parsed.toString();
        return number.length > 10; // Simple validation for testing
      }),
    })),
  },
}));

jest.mock('./src/shared/utils/logger', () => ({
  __esModule: true,
  default: {
    info: jest.fn(),
    warn: jest.fn(),
    error: jest.fn(),
    debug: jest.fn(),
  },
}));

jest.mock('@react-navigation/native', () => ({
  useNavigation: jest.fn(),
  useRoute: jest.fn(),
  StackActions: {
    push: jest.fn((name, params) => ({type: 'PUSH', payload: {name, params}})),
  },
}));

jest.mock('react-native-share', () => ({
  default: jest.fn(),
}));

jest.useFakeTimers();
