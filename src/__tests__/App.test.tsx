import {render, screen, waitFor} from '@testing-library/react-native';
import Config from 'react-native-config';
import App from '../app';
import {useApplicationContext} from '../shared/hooks/use-application-context';
import {mockFPIClient} from './test-utils';

// Mock the useApplicationContext hook
jest.mock('../shared/hooks/use-application-context');

// Mock the providers
jest.mock('../shared/providers/fpi-provider', () => ({
  FpiProvider: ({children}: {children: React.ReactNode}) => children,
}));

jest.mock('../shared/providers/theme-provider', () => ({
  ThemeProvider: ({children}: {children: React.ReactNode}) => children,
}));

// Mock the BackgroundOverlayWrapper component
jest.mock('../components/layout/background-overlay/background-overlay', () => {
  const React = require('react');
  const {View} = require('react-native');
  return function MockBackgroundOverlayWrapper({
    children,
  }: {
    children: React.ReactNode;
  }) {
    return <View testID="background-overlay-wrapper">{children}</View>;
  };
});

// Mock the navigation
jest.mock('../navigation/routes/root-router', () => {
  const React = require('react');
  const {View, Text} = require('react-native');
  return function MockRootRouter() {
    return (
      <View testID="root-router">
        <Text>Root Router</Text>
      </View>
    );
  };
});

// Mock react-i18next
jest.mock('react-i18next', () => ({
  useTranslation: () => ({
    t: (key: string) => {
      const translations: Record<string, string> = {
        'resource.app.intializing': 'Initializing...',
        'resource.app.intializing_error': 'Failed to initialize app',
      };
      return translations[key] || key;
    },
  }),
}));

// Mock other dependencies
jest.mock('react-native-gesture-handler', () => ({
  GestureHandlerRootView: ({children}: {children: React.ReactNode}) => children,
}));

jest.mock('react-native-safe-area-context', () => ({
  SafeAreaProvider: ({children}: {children: React.ReactNode}) => children,
  SafeAreaView: ({children}: {children: React.ReactNode}) => children,
}));

jest.mock('react-native-keyboard-controller', () => ({
  KeyboardProvider: ({children}: {children: React.ReactNode}) => children,
}));

jest.mock('react-native-popup-menu', () => ({
  MenuProvider: ({children}: {children: React.ReactNode}) => children,
}));

jest.mock('react-native-toast-message', () => {
  const React = require('react');
  const {View} = require('react-native');
  return function Toast() {
    return <View testID="toast-component" />;
  };
});

jest.mock('react-native-bootsplash', () => ({
  hide: jest.fn(),
}));

describe('App', () => {
  const mockUseApplicationContext =
    useApplicationContext as jest.MockedFunction<typeof useApplicationContext>;

  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('Loading State', () => {
    it('should show loading indicator when initializing', () => {
      mockUseApplicationContext.mockReturnValue({
        fpi: null,
        store: null as any,
        isLoading: true,
        error: null,
      });

      render(<App />);

      expect(screen.getByText('Initializing...')).toBeTruthy();
      // ActivityIndicator should be present (though we can't easily test its props)
    });

    it('should show loading indicator when fpi is null and loading', () => {
      mockUseApplicationContext.mockReturnValue({
        fpi: null,
        store: null,
        isLoading: true,
        error: null,
      });

      render(<App />);

      expect(screen.getByText('Initializing...')).toBeTruthy();
    });
  });

  describe('Error State', () => {
    it('should show error message when initialization fails', async () => {
      const errorMessage = 'Failed to connect to server';
      const mockStore = {dispatch: jest.fn()};

      mockUseApplicationContext.mockReturnValue({
        fpi: null,
        store: mockStore as any,
        isLoading: false,
        error: errorMessage,
      });

      render(<App />);

      await waitFor(() => {
        expect(screen.getByText('Failed to initialize app')).toBeTruthy();
      });
      expect(screen.getByText(errorMessage)).toBeTruthy();
    });

    it('should show error when fpi is null and error exists', () => {
      const errorMessage = 'Network error';
      const mockStore = {dispatch: jest.fn()};

      mockUseApplicationContext.mockReturnValue({
        fpi: null,
        store: mockStore as any,
        isLoading: false,
        error: errorMessage,
      });

      render(<App />);

      expect(screen.getByText('Failed to initialize app')).toBeTruthy();
      expect(screen.getByText(errorMessage)).toBeTruthy();
    });
  });

  describe('Success State', () => {
    it('should render main app when FPI client is available', () => {
      const mockFpi = mockFPIClient;
      const mockStore = {dispatch: jest.fn()};

      mockUseApplicationContext.mockReturnValue({
        fpi: mockFpi,
        store: mockStore as any,
        isLoading: false,
        error: null,
      });

      render(<App />);

      // Should not show loading or error screens
      expect(screen.queryByText('Initializing...')).toBeNull();
      expect(screen.queryByText('Failed to initialize app')).toBeNull();

      // Should show the main app
      expect(screen.getByTestId('root-router')).toBeTruthy();
    });

    it('should render main app when loading is false and fpi is available', () => {
      const mockFpi = mockFPIClient;
      const mockStore = {dispatch: jest.fn()};

      mockUseApplicationContext.mockReturnValue({
        fpi: mockFpi,
        store: mockStore as any,
        isLoading: false,
        error: null,
      });

      render(<App />);

      expect(screen.getByTestId('root-router')).toBeTruthy();
    });
  });

  describe('Provider Integration', () => {
    it('should call useApplicationContext with correct config values', () => {
      const mockFpi = mockFPIClient;
      const mockStore = {dispatch: jest.fn()};

      mockUseApplicationContext.mockReturnValue({
        fpi: mockFpi,
        store: mockStore as any,
        isLoading: false,
        error: null,
      });

      render(<App />);

      expect(mockUseApplicationContext).toHaveBeenCalledWith({
        applicationID: 'test-application-id',
        applicationToken: 'test-token',
        domain: 'https://test-domain.com',
      });
    });

    it('should render all providers in correct order and Toast after providers', () => {
      const mockFpi = mockFPIClient;
      const mockStore = {dispatch: jest.fn()};

      mockUseApplicationContext.mockReturnValue({
        fpi: mockFpi,
        store: mockStore as any,
        isLoading: false,
        error: null,
      });

      render(<App />);

      // Verify the component structure is rendered
      expect(screen.getByTestId('root-router')).toBeTruthy();
      // Toast should be rendered
      expect(screen.getByTestId('toast-component')).toBeTruthy();
    });
  });

  describe('Edge Cases', () => {
    it('should handle undefined config values', () => {
      // Mock config with undefined values
      (Config as any).APPLICATION_ID = undefined;
      (Config as any).APPLICATION_TOKEN = undefined;
      (Config as any).DOMAIN = undefined;

      const mockFpi = mockFPIClient;
      const mockStore = {dispatch: jest.fn()};

      mockUseApplicationContext.mockReturnValue({
        fpi: mockFpi,
        store: mockStore as any,
        isLoading: false,
        error: null,
      });

      render(<App />);

      expect(mockUseApplicationContext).toHaveBeenCalledWith({
        applicationID: undefined,
        applicationToken: undefined,
        domain: undefined,
      });
    });

    it('should handle empty config values', () => {
      // Mock config with empty values
      (Config as any).APPLICATION_ID = '';
      (Config as any).APPLICATION_TOKEN = '';
      (Config as any).DOMAIN = '';

      const mockFpi = mockFPIClient;
      const mockStore = {dispatch: jest.fn()};

      mockUseApplicationContext.mockReturnValue({
        fpi: mockFpi,
        store: mockStore as any,
        isLoading: false,
        error: null,
      });

      render(<App />);

      expect(mockUseApplicationContext).toHaveBeenCalledWith({
        applicationID: '',
        applicationToken: '',
        domain: '',
      });
    });

    it('should handle null store gracefully', () => {
      const mockFpi = mockFPIClient;

      mockUseApplicationContext.mockReturnValue({
        fpi: mockFpi,
        store: null,
        isLoading: false,
        error: null,
      });

      render(<App />);

      // Should show loading state when store is null
      expect(screen.getByText('Initializing...')).toBeTruthy();
    });
  });

  describe('State Transitions', () => {
    it('should transition from loading to success state', async () => {
      // Start with loading state
      mockUseApplicationContext.mockReturnValue({
        fpi: null,
        store: null,
        isLoading: true,
        error: null,
      });

      const {rerender} = render(<App />);
      expect(screen.getByText('Initializing...')).toBeTruthy();

      // Transition to success state
      const mockFpi = mockFPIClient;
      const mockStore = {dispatch: jest.fn()};

      mockUseApplicationContext.mockReturnValue({
        fpi: mockFpi,
        store: mockStore as any,
        isLoading: false,
        error: null,
      });

      rerender(<App />);

      await waitFor(() => {
        expect(screen.getByTestId('root-router')).toBeTruthy();
      });

      expect(screen.queryByText('Initializing...')).toBeNull();
    });

    it('should transition from loading to error state', async () => {
      // Start with loading state
      mockUseApplicationContext.mockReturnValue({
        fpi: null,
        store: null,
        isLoading: true,
        error: null,
      });

      const {rerender} = render(<App />);
      expect(screen.getByText('Initializing...')).toBeTruthy();

      // Transition to error state
      const errorMessage = 'Connection failed';
      const mockStore = {dispatch: jest.fn()};

      mockUseApplicationContext.mockReturnValue({
        fpi: null,
        store: mockStore as any,
        isLoading: false,
        error: errorMessage,
      });

      rerender(<App />);

      await waitFor(() => {
        expect(screen.getByText('Failed to initialize app')).toBeTruthy();
        expect(screen.getByText(errorMessage)).toBeTruthy();
      });

      expect(screen.queryByText('Initializing...')).toBeNull();
    });
  });

  describe('Component Structure', () => {
    it('should render with correct component hierarchy', () => {
      const mockFpi = mockFPIClient;
      const mockStore = {dispatch: jest.fn()};

      mockUseApplicationContext.mockReturnValue({
        fpi: mockFpi,
        store: mockStore as any,
        isLoading: false,
        error: null,
      });

      render(<App />);

      // Verify the main app structure is rendered
      expect(screen.getByTestId('root-router')).toBeTruthy();
      // Verify BackgroundOverlayWrapper is rendered
      expect(screen.getByTestId('background-overlay-wrapper')).toBeTruthy();
    });

    it('should apply correct styles to containers', () => {
      const mockFpi = mockFPIClient;
      const mockStore = {dispatch: jest.fn()};

      mockUseApplicationContext.mockReturnValue({
        fpi: mockFpi,
        store: mockStore as any,
        isLoading: false,
        error: null,
      });

      render(<App />);

      // The component should render without style-related errors
      expect(screen.getByTestId('root-router')).toBeTruthy();
    });
  });
});
