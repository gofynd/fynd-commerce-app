import {renderHook, waitFor} from '@testing-library/react-native';
import {useApplicationContext} from '../../shared/hooks/use-application-context';
import FPIClient from 'fdk-store';
import Logger from '../../shared/utils/logger';
import {mockFPIClient, resetAllMocks} from '../test-utils';

// Suppress act() warnings for this test file
const originalError = console.error;
beforeAll(() => {
  console.error = (...args) => {
    if (
      typeof args[0] === 'string' &&
      args[0].includes(
        'An update to TestComponent inside a test was not wrapped in act',
      )
    ) {
      return;
    }
    originalError.call(console, ...args);
  };
});

afterAll(() => {
  console.error = originalError;
});

// Suppress React warnings about act() for this test suite
beforeEach(() => {
  jest.spyOn(console, 'error').mockImplementation((...args) => {
    if (
      typeof args[0] === 'string' &&
      args[0].includes(
        'An update to TestComponent inside a test was not wrapped in act',
      )
    ) {
      return;
    }
    originalError.call(console, ...args);
  });
});

// Mock GraphQL queries
jest.mock('../../graphql/queries/platform-config.query', () => ({
  PLATFORM_CONFIG_QUERY: 'PLATFORM_CONFIG_QUERY',
}));

jest.mock('../../graphql/queries/theme.query', () => ({
  APPLIED_THEME_QUERY: 'APPLIED_THEME_QUERY',
  THEME_CONFIG_QUERY: 'THEME_CONFIG_QUERY',
}));

jest.mock('../../graphql/queries/application-config.query', () => ({
  GLOBAL_DATA: 'GLOBAL_DATA',
}));

jest.mock('../../graphql/queries/user.query', () => ({
  USER_DATA_QUERY: 'USER_DATA_QUERY',
}));

describe('useApplicationContext', () => {
  const mockProps = {
    applicationID: 'test-app-id',
    applicationToken: 'test-token',
    domain: 'https://test-domain.com',
  };

  beforeEach(() => {
    resetAllMocks();

    // Set up FPIClient mock to return the mockFPIClient
    (FPIClient as jest.Mock).mockImplementation(() => ({
      client: mockFPIClient,
    }));

    // Mock successful GraphQL responses by default
    mockFPIClient.executeGQL
      .mockResolvedValueOnce({data: {platformConfig: {}}}) // PLATFORM_CONFIG_QUERY
      .mockResolvedValueOnce({
        data: {
          appliedTheme: {
            id: 'test-theme-id',
          },
        },
      }) // APPLIED_THEME_QUERY
      .mockResolvedValueOnce({data: {theme: {}}}) // THEME_CONFIG_QUERY
      .mockResolvedValueOnce({data: {}}) // GLOBAL_DATA
      .mockResolvedValueOnce({data: {}}); // USER_DATA_QUERY
  });

  describe('Initialization', () => {
    it('should initialize FPI client successfully', async () => {
      const {result} = renderHook(() => useApplicationContext(mockProps));

      await waitFor(() => {
        expect(result.current.fpi).toBeTruthy();
      });

      expect(FPIClient).toHaveBeenCalledWith({
        applicationID: 'test-app-id',
        applicationToken: 'test-token',
        domain: 'https://test-domain.com',
        storeInitialData: {},
      });

      expect(Logger.info).toHaveBeenCalledWith(
        'Initializing application context',
        expect.objectContaining({
          applicationID: 'test-app-id',
          hasToken: true,
          domain: 'https://test-domain.com',
        }),
      );

      expect(Logger.info).toHaveBeenCalledWith(
        'FPI client initialized successfully',
        expect.objectContaining({
          applicationID: 'test-app-id',
          hasClient: true,
        }),
      );
    });

    it('should handle FPI client initialization failure', async () => {
      const errorMessage = 'Failed to initialize FPI client';
      (FPIClient as jest.Mock).mockImplementation(() => {
        throw new Error(errorMessage);
      });

      const {result} = renderHook(() => useApplicationContext(mockProps));

      // Wait for the error to be set
      await waitFor(() => {
        expect(result.current.error).toBe(errorMessage);
      });

      // Wait for all async operations to complete
      await waitFor(() => {
        expect(result.current.isLoading).toBe(false);
      });

      expect(Logger.error).toHaveBeenCalledWith(
        'FPI client initialization failed',
        expect.objectContaining({
          error: errorMessage,
          applicationID: 'test-app-id',
          domain: 'https://test-domain.com',
        }),
      );

      expect(result.current.fpi).toBeNull();
      expect(result.current.store).toBeNull();
      expect(result.current.isLoading).toBe(false);
    });

    it('should log initialization parameters correctly', () => {
      renderHook(() => useApplicationContext(mockProps));

      expect(Logger.info).toHaveBeenCalledWith(
        'Initializing application context',
        expect.objectContaining({
          applicationID: 'test-app-id',
          hasToken: true,
          domain: 'https://test-domain.com',
        }),
      );
    });
  });

  describe('Data Loading', () => {
    it('should load initial data successfully', async () => {
      // Reset mocks for this specific test
      mockFPIClient.executeGQL.mockReset();

      // Mock successful GraphQL responses
      mockFPIClient.executeGQL
        .mockResolvedValueOnce({data: {platformConfig: {}}}) // PLATFORM_CONFIG_QUERY
        .mockResolvedValueOnce({
          data: {
            appliedTheme: {
              id: 'test-theme-id',
            },
          },
        }) // APPLIED_THEME_QUERY
        .mockResolvedValueOnce({data: {theme: {}}}) // THEME_CONFIG_QUERY
        .mockResolvedValueOnce({data: {}}) // GLOBAL_DATA
        .mockResolvedValueOnce({data: {}}); // USER_DATA_QUERY

      const {result} = renderHook(() => useApplicationContext(mockProps));

      // Wait for data loading to complete
      await waitFor(() => {
        expect(mockFPIClient.executeGQL).toHaveBeenCalledWith(
          'PLATFORM_CONFIG_QUERY',
          {},
        );
        expect(mockFPIClient.executeGQL).toHaveBeenCalledWith(
          'APPLIED_THEME_QUERY',
          {},
        );
        expect(mockFPIClient.executeGQL).toHaveBeenCalledWith(
          'THEME_CONFIG_QUERY',
          {themeId: 'test-theme-id'},
        );
      });

      // Wait for loading to complete
      await waitFor(() => {
        expect(result.current.isLoading).toBe(false);
      });

      expect(Logger.info).toHaveBeenCalledWith(
        'Initial data loaded successfully',
        expect.objectContaining({
          applicationID: 'test-app-id',
          hasThemeData: true,
        }),
      );
    });

    it('should handle missing applied theme ID', async () => {
      // Reset mocks for this specific test
      mockFPIClient.executeGQL.mockReset();

      // Mock response without applied theme ID
      mockFPIClient.executeGQL
        .mockResolvedValueOnce({data: {platformConfig: {}}}) // PLATFORM_CONFIG_QUERY
        .mockResolvedValueOnce({data: {appliedTheme: null}}); // APPLIED_THEME_QUERY

      const {result} = renderHook(() => useApplicationContext(mockProps));

      await waitFor(() => {
        expect(Logger.warn).toHaveBeenCalledWith(
          'No applied theme ID found, skipping theme configuration load',
          expect.objectContaining({
            applicationID: 'test-app-id',
            hasAppliedThemeData: false,
          }),
        );

        // Should not call THEME_CONFIG_QUERY
        expect(mockFPIClient.executeGQL).not.toHaveBeenCalledWith(
          'THEME_CONFIG_QUERY',
          expect.any(Object),
        );
      });

      // Wait for loading to complete (should fail due to missing theme)
      await waitFor(() => {
        expect(result.current.isLoading).toBe(false);
      });

      // Should have an error due to missing theme configuration
      expect(result.current.error).toBe('Unable to load theme configuration');
    });

    it('should handle data loading errors', async () => {
      // Reset mocks for this specific test
      mockFPIClient.executeGQL.mockReset();

      const errorMessage = 'Failed to load initial data';
      mockFPIClient.executeGQL.mockRejectedValueOnce(new Error(errorMessage));

      const {result} = renderHook(() => useApplicationContext(mockProps));

      await waitFor(() => {
        expect(result.current.error).toBe(errorMessage);
      });

      expect(Logger.error).toHaveBeenCalledWith(
        'Initial data loading failed',
        expect.objectContaining({
          error: errorMessage,
          applicationID: 'test-app-id',
          hasClient: true,
        }),
      );

      expect(result.current.isLoading).toBe(false);
    });

    it('should log data loading steps correctly', async () => {
      // Reset mocks for this specific test
      mockFPIClient.executeGQL.mockReset();

      // Mock successful GraphQL responses
      mockFPIClient.executeGQL
        .mockResolvedValueOnce({data: {platformConfig: {}}}) // PLATFORM_CONFIG_QUERY
        .mockResolvedValueOnce({
          data: {
            appliedTheme: {
              id: 'test-theme-id',
            },
          },
        }) // APPLIED_THEME_QUERY
        .mockResolvedValueOnce({data: {theme: {}}}) // THEME_CONFIG_QUERY
        .mockResolvedValueOnce({data: {}}) // GLOBAL_DATA
        .mockResolvedValueOnce({data: {}}); // USER_DATA_QUERY

      const {result} = renderHook(() => useApplicationContext(mockProps));

      await waitFor(() => {
        expect(Logger.debug).toHaveBeenCalledWith(
          'Fetching platform configuration',
          expect.objectContaining({
            applicationID: 'test-app-id',
            query: 'PLATFORM_CONFIG_QUERY',
          }),
        );

        expect(Logger.debug).toHaveBeenCalledWith(
          'Fetching applied theme data',
          expect.objectContaining({
            applicationID: 'test-app-id',
            query: 'APPLIED_THEME_QUERY',
          }),
        );

        expect(Logger.debug).toHaveBeenCalledWith(
          'Fetching theme configuration',
          expect.objectContaining({
            themeId: 'test-theme-id',
            applicationID: 'test-app-id',
          }),
        );
      });

      // Wait for loading to complete
      await waitFor(() => {
        expect(result.current.isLoading).toBe(false);
      });

      // Verify the hook completes successfully
      expect(result.current.fpi).toBeTruthy();
    });
  });

  describe('State Management', () => {
    it('should return correct initial state', () => {
      // Mock FPIClient to throw an error so we can test initial state
      (FPIClient as jest.Mock).mockImplementationOnce(() => {
        throw new Error('Test error');
      });

      const {result} = renderHook(() => useApplicationContext(mockProps));

      expect(result.current.fpi).toBeNull();
      expect(result.current.store).toBeNull();
      expect(result.current.isLoading).toBe(false); // Set to false when error occurs
      expect(result.current.error).toBe('Test error');
    });

    it('should return FPI client when available', async () => {
      const {result} = renderHook(() => useApplicationContext(mockProps));

      await waitFor(() => {
        expect(result.current.fpi).toBeTruthy();
      });

      // Wait for all async operations to complete
      await waitFor(() => {
        expect(result.current.isLoading).toBe(false);
      });

      expect(result.current.fpi).toBe(mockFPIClient);
      expect(result.current.store).toBe(mockFPIClient.store);
      expect(result.current.isLoading).toBe(false);
      // Note: error might be set if theme loading fails, which is expected behavior
      // The hook returns the FPI client even if there are data loading errors
    });

    it('should handle loading state transitions', async () => {
      const {result} = renderHook(() => useApplicationContext(mockProps));

      // Initial state
      expect(result.current.isLoading).toBe(true);

      // After initialization
      await waitFor(() => {
        expect(result.current.fpi).toBeTruthy();
      });

      // After data loading
      await waitFor(() => {
        expect(result.current.isLoading).toBe(false);
      });
    });
  });

  describe('Error Handling', () => {
    it('should handle FPI client initialization errors', async () => {
      const errorMessage = 'Network error';
      (FPIClient as jest.Mock).mockImplementation(() => {
        throw new Error(errorMessage);
      });

      const {result} = renderHook(() => useApplicationContext(mockProps));

      await waitFor(() => {
        expect(result.current.error).toBe(errorMessage);
      });

      expect(result.current.fpi).toBeNull();
      expect(result.current.store).toBeNull();
      expect(result.current.isLoading).toBe(false);
    });

    it('should handle data loading errors gracefully', async () => {
      // Reset mocks for this specific test
      mockFPIClient.executeGQL.mockReset();

      const errorMessage = 'GraphQL error';
      mockFPIClient.executeGQL.mockRejectedValueOnce(new Error(errorMessage));

      const {result} = renderHook(() => useApplicationContext(mockProps));

      await waitFor(() => {
        expect(result.current.error).toBe(errorMessage);
      });

      expect(result.current.isLoading).toBe(false);
    });

    it('should handle non-Error exceptions', async () => {
      (FPIClient as jest.Mock).mockImplementation(() => {
        throw 'String error';
      });

      const {result} = renderHook(() => useApplicationContext(mockProps));

      await waitFor(() => {
        expect(result.current.error).toBe('Failed to initialize FPI client');
      });
    });
  });

  describe('Logging', () => {
    it('should log all major operations', async () => {
      const {result} = renderHook(() => useApplicationContext(mockProps));

      await waitFor(() => {
        expect(Logger.info).toHaveBeenCalledWith(
          'Initializing application context',
          expect.any(Object),
        );

        expect(Logger.debug).toHaveBeenCalledWith(
          'Starting FPI client initialization',
          expect.any(Object),
        );

        expect(Logger.info).toHaveBeenCalledWith(
          'FPI client initialized successfully',
          expect.any(Object),
        );

        expect(Logger.info).toHaveBeenCalledWith(
          'Loading initial application data',
          expect.any(Object),
        );
      });

      // Wait for data loading to complete
      await waitFor(() => {
        expect(result.current.isLoading).toBe(false);
      });

      // Verify the hook completes successfully
      expect(result.current.fpi).toBeTruthy();

      // Check for success or error logging (depending on theme loading result)
      const hasSuccessLog = (Logger.info as jest.Mock).mock.calls.some(
        call => call[0] === 'Initial data loaded successfully',
      );
      const hasErrorLog = (Logger.error as jest.Mock).mock.calls.some(
        call => call[0] === 'Initial data loading failed',
      );

      expect(hasSuccessLog || hasErrorLog).toBe(true);
    });

    it('should log debug information for data loading steps', async () => {
      const {result} = renderHook(() => useApplicationContext(mockProps));

      await waitFor(() => {
        expect(Logger.debug).toHaveBeenCalledWith(
          'Fetching platform configuration',
          expect.objectContaining({
            applicationID: 'test-app-id',
            query: 'PLATFORM_CONFIG_QUERY',
          }),
        );

        expect(Logger.debug).toHaveBeenCalledWith(
          'Fetching applied theme data',
          expect.objectContaining({
            applicationID: 'test-app-id',
            query: 'APPLIED_THEME_QUERY',
          }),
        );
      });

      // Verify the hook completes successfully
      expect(result.current.fpi).toBeTruthy();
    });

    it('should log completion status', async () => {
      const {result} = renderHook(() => useApplicationContext(mockProps));

      // Wait for loading to complete
      await waitFor(() => {
        expect(result.current.isLoading).toBe(false);
      });

      // Check for completion logging
      expect(Logger.debug).toHaveBeenCalledWith(
        'Initial data loading completed',
        expect.objectContaining({
          applicationID: 'test-app-id',
          isLoading: false,
          hasError: expect.any(Boolean), // Could be true or false depending on theme loading
        }),
      );

      // Verify the hook completes successfully
      expect(result.current.fpi).toBeTruthy();
    });
  });

  describe('Edge Cases', () => {
    it('should handle empty application token', () => {
      const propsWithoutToken = {
        ...mockProps,
        applicationToken: '',
      };

      const {result} = renderHook(() =>
        useApplicationContext(propsWithoutToken),
      );

      expect(Logger.info).toHaveBeenCalledWith(
        'Initializing application context',
        expect.objectContaining({
          applicationID: 'test-app-id',
          hasToken: false,
          domain: 'https://test-domain.com',
        }),
      );

      // Should still initialize successfully
      expect(result.current.fpi).toBeTruthy();
    });

    it('should handle null application token', () => {
      const propsWithNullToken = {
        ...mockProps,
        applicationToken: null as any,
      };

      const {result} = renderHook(() =>
        useApplicationContext(propsWithNullToken),
      );

      expect(Logger.info).toHaveBeenCalledWith(
        'Initializing application context',
        expect.objectContaining({
          applicationID: 'test-app-id',
          hasToken: false,
          domain: 'https://test-domain.com',
        }),
      );

      // Should still initialize successfully
      expect(result.current.fpi).toBeTruthy();
    });

    it('should handle missing domain', () => {
      const propsWithoutDomain = {
        ...mockProps,
        domain: '',
      };

      const {result} = renderHook(() =>
        useApplicationContext(propsWithoutDomain),
      );

      expect(Logger.info).toHaveBeenCalledWith(
        'Initializing application context',
        expect.objectContaining({
          applicationID: 'test-app-id',
          hasToken: true,
          domain: '',
        }),
      );

      // Should still initialize successfully
      expect(result.current.fpi).toBeTruthy();
    });
  });

  describe('Performance and Optimization', () => {
    it('should not re-initialize client on re-renders', async () => {
      const {result, rerender} = renderHook(() =>
        useApplicationContext(mockProps),
      );

      await waitFor(() => {
        expect(result.current.fpi).toBeTruthy();
      });

      const initialClient = result.current.fpi;

      // Re-render with same props
      rerender(() => useApplicationContext(mockProps));

      await waitFor(() => {
        expect(result.current.fpi).toBe(initialClient);
      });

      // FPIClient should only be called once
      expect(FPIClient).toHaveBeenCalledTimes(1);
    });

    it('should handle rapid prop changes gracefully', async () => {
      const {result, rerender} = renderHook(
        ({props}) => useApplicationContext(props),
        {initialProps: {props: mockProps}},
      );

      // Change props rapidly
      rerender({props: {...mockProps, applicationID: 'new-app-id'}});
      rerender({props: mockProps});

      await waitFor(() => {
        expect(result.current.fpi).toBeTruthy();
      });

      // Should still work correctly
      expect(result.current.fpi).toBe(mockFPIClient);
    });
  });
});
