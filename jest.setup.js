import '@testing-library/jest-native/extend-expect';
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

// Mock i18n
jest.mock('react-i18next', () => ({
  useTranslation: () => ({
    t: key => ({
      'resource.auth.login.get_otp': 'Get OTP',
      'resource.auth.login.terms_of_service': 'Terms of Service',
      'resource.auth.login.password': 'Password',
      'resource.auth.login.email_or_phone': 'Email or Phone',
      'resource.auth.login.login_caps': 'LOGIN',
      'resource.auth.login.forgot_password': 'Forgot Password?',
      'resource.common.password_message': 'Password must be at least 8 characters and contain at least 1 letter, 1 number and 1 special character',
      'resource.common.enter_valid_username': 'Enter a valid username',
      'resource.common.enter_valid_phone_number': 'Enter valid phone number',
      'resource.auth.login.terms_of_service': 'Terms of Service',
      'resource.auth.login.privacy_policy': 'Privacy Policy',
      'resource.localization.verify_account': 'Verify your account',
      'resource.common.resend_otp': 'Resend OTP',
    }[key] || key),
  }),
}));

// Mock gesture-handler
jest.mock('react-native-gesture-handler', () => {
  const View = require('react-native/Libraries/Components/View/View');
  return {
    ...View,
    ScrollView: View,
    PanGestureHandler: ({ children }) => children,
    GestureHandlerRootView: ({ children }) => children,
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
      handleSubmit: (fn) => () => fn({
        username: 'test@example.com',
        phone: { countryCode: '91', mobile: '9999999999', isValidNumber: true },
        password: 'Valid@123',
      }),
      setValue: jest.fn(),
      watch: jest.fn((field) => {
        if (field === 'username') return 'test@example.com';
        if (field === 'password') return 'Valid@123';
        if (field === 'phone') return { countryCode: '91', mobile: '9999999999', isValidNumber: true };
        return '';
      }),
      setError: jest.fn(),
      clearErrors: jest.fn(),
      formState: {
        errors: {
          root: { message: 'Login failed' }
        }
      },      
      reset: jest.fn(),
      register: jest.fn(),
    }),
    Controller: ({ render }) =>
      render({
        field: {
          onChange: jest.fn(),
          onBlur: jest.fn(),
          value: '',
        },
        fieldState: { error: null },
      }),
  };
});



jest.mock('react-native-phone-number-input', () => {
  return jest.fn().mockImplementation(() => null);
});

jest.mock('react-native-country-picker-modal', () => {
  return {
    CountryPicker: () => null,
  };
});

jest.mock('@/helper/utils', () => ({
  checkIfNumber: jest.fn(() => false),
  validatePasswordField: jest.fn(() => false), // forces validation to fail
}));

jest.mock('react-native/Libraries/Interaction/InteractionManager', () => ({
  runAfterInteractions: (cb) => cb && cb(),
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
      Navigator: ({ children }) => <>{children}</>,
      Screen: ({ children }) => <>{children()}</>,
    }),
  };
});

jest.spyOn(global.console, 'log').mockImplementation(() => {});




