import {renderHook} from '@testing-library/react-native';
import {useWebViewEventHandler} from '../../../shared/hooks/use-webview-event-handler';

// Mock CookieManager
jest.mock('@react-native-cookies/cookies', () => ({
  __esModule: true,
  default: {
    get: jest.fn(),
    set: jest.fn(),
    clearAll: jest.fn(),
  },
}));

// Mock useFpi hook
jest.mock('../../../shared/hooks/use-fpi', () => ({
  useFpi: jest.fn(() => ({
    fpi: {
      executeGQL: jest.fn(),
      custom: {
        setValue: jest.fn(),
      },
    },
  })),
}));

// Mock the logger
jest.mock('../../../shared/utils/logger', () => ({
  info: jest.fn(),
  debug: jest.fn(),
  warn: jest.fn(),
  error: jest.fn(),
}));

describe('useWebViewEventHandler', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('webEventHandler', () => {
    it('should handle web view events correctly', () => {
      const {result} = renderHook(() => useWebViewEventHandler());

      const mockEvent: any = {
        nativeEvent: {
          data: JSON.stringify({
            type: 'test-event',
            payload: {test: 'data'},
          }),
        },
      } as any;

      expect(() => {
        result.current.webEventHandler(mockEvent);
      }).not.toThrow();
    });

    it('should handle malformed JSON data gracefully', () => {
      const {result} = renderHook(() => useWebViewEventHandler());

      const mockEvent: any = {
        nativeEvent: {
          data: 'invalid-json-data',
        },
      } as any;

      expect(() => {
        result.current.webEventHandler(mockEvent);
      }).not.toThrow();
    });

    it('should handle empty event data', () => {
      const {result} = renderHook(() => useWebViewEventHandler());

      const mockEvent: any = {
        nativeEvent: {
          data: '',
        },
      } as any;

      expect(() => {
        result.current.webEventHandler(mockEvent);
      }).not.toThrow();
    });

    it('should handle null event data', () => {
      const {result} = renderHook(() => useWebViewEventHandler());

      const mockEvent: any = {
        nativeEvent: {
          data: null,
        },
      } as any;

      expect(() => {
        result.current.webEventHandler(mockEvent);
      }).not.toThrow();
    });

    it('should handle undefined event data', () => {
      const {result} = renderHook(() => useWebViewEventHandler());

      const mockEvent: any = {
        nativeEvent: {
          data: undefined,
        },
      } as any;

      expect(() => {
        result.current.webEventHandler(mockEvent);
      }).not.toThrow();
    });

    it('should handle events with missing nativeEvent', () => {
      const {result} = renderHook(() => useWebViewEventHandler());

      const mockEvent: any = {
        nativeEvent: undefined,
      } as any;

      expect(() => {
        result.current.webEventHandler(mockEvent);
      }).toThrow("Cannot read properties of undefined (reading 'data')");
    });

    it('should handle events with missing data property', () => {
      const {result} = renderHook(() => useWebViewEventHandler());

      const mockEvent: any = {
        nativeEvent: {},
      } as any;

      expect(() => {
        result.current.webEventHandler(mockEvent);
      }).not.toThrow();
    });
  });

  describe('navigationEventHandler', () => {
    it('should handle navigation state changes correctly', () => {
      const {result} = renderHook(() => useWebViewEventHandler());

      const mockNavState: any = {
        url: 'https://example.com',
        title: 'Test Page',
        loading: false,
        canGoBack: true,
        canGoForward: false,
      };

      expect(() => {
        result.current.navigationEventHandler(mockNavState as any);
      }).not.toThrow();
    });

    it('should handle navigation state with loading true', () => {
      const {result} = renderHook(() => useWebViewEventHandler());

      const mockNavState: any = {
        url: 'https://example.com',
        title: 'Loading Page',
        loading: true,
        canGoBack: false,
        canGoForward: false,
      };

      expect(() => {
        result.current.navigationEventHandler(mockNavState);
      }).not.toThrow();
    });

    it('should handle navigation state with null values', () => {
      const {result} = renderHook(() => useWebViewEventHandler());

      const mockNavState: any = {
        url: null,
        title: null,
        loading: false,
        canGoBack: null,
        canGoForward: null,
      };

      expect(() => {
        result.current.navigationEventHandler(mockNavState);
      }).not.toThrow();
    });

    it('should handle navigation state with undefined values', () => {
      const {result} = renderHook(() => useWebViewEventHandler());

      const mockNavState: any = {
        url: undefined,
        title: undefined,
        loading: undefined,
        canGoBack: undefined,
        canGoForward: undefined,
      };

      expect(() => {
        result.current.navigationEventHandler(mockNavState);
      }).not.toThrow();
    });

    it('should handle empty navigation state object', () => {
      const {result} = renderHook(() => useWebViewEventHandler());

      const mockNavState: any = {};

      expect(() => {
        result.current.navigationEventHandler(mockNavState);
      }).not.toThrow();
    });

    it('should handle navigation state with additional properties', () => {
      const {result} = renderHook(() => useWebViewEventHandler());

      const mockNavState: any = {
        url: 'https://example.com',
        title: 'Test Page',
        loading: false,
        canGoBack: true,
        canGoForward: false,
        extraProperty: 'extra-value',
        anotherProperty: 123,
      };

      expect(() => {
        result.current.navigationEventHandler(mockNavState);
      }).not.toThrow();
    });
  });

  describe('Hook structure', () => {
    it('should return both event handlers', () => {
      const {result} = renderHook(() => useWebViewEventHandler());

      expect(result.current).toHaveProperty('webEventHandler');
      expect(result.current).toHaveProperty('navigationEventHandler');
      expect(typeof result.current.webEventHandler).toBe('function');
      expect(typeof result.current.navigationEventHandler).toBe('function');
    });

    it('should return function references', () => {
      const {result} = renderHook(() => useWebViewEventHandler());

      expect(typeof result.current.webEventHandler).toBe('function');
      expect(typeof result.current.navigationEventHandler).toBe('function');
    });
  });

  describe('Error handling', () => {
    it('should handle JSON parse errors gracefully', () => {
      const {result} = renderHook(() => useWebViewEventHandler());

      // Mock JSON.parse to throw an error
      const originalParse = JSON.parse;
      JSON.parse = jest.fn().mockImplementation(() => {
        throw new Error('JSON Parse Error');
      });

      const mockEvent: any = {
        nativeEvent: {
          data: '{"valid": "json"}',
        },
      };

      expect(() => {
        result.current.webEventHandler(mockEvent as any);
      }).not.toThrow();

      // Restore original JSON.parse
      JSON.parse = originalParse;
    });

    it('should handle events that throw errors', () => {
      const {result} = renderHook(() => useWebViewEventHandler());

      const mockEvent: any = {
        nativeEvent: {
          data: JSON.stringify({
            type: 'error-event',
            payload: {error: 'test-error'},
          }),
        },
      };

      expect(() => {
        result.current.webEventHandler(mockEvent);
      }).not.toThrow();
    });
  });

  describe('Integration scenarios', () => {
    it('should handle multiple rapid events', () => {
      const {result} = renderHook(() => useWebViewEventHandler());

      const events = [
        {
          nativeEvent: {
            data: JSON.stringify({type: 'event1', payload: {}}),
          },
        },
        {
          nativeEvent: {
            data: JSON.stringify({type: 'event2', payload: {}}),
          },
        },
        {
          nativeEvent: {
            data: JSON.stringify({type: 'event3', payload: {}}),
          },
        },
      ];

      expect(() => {
        events.forEach(event => {
          result.current.webEventHandler(event as any);
        });
      }).not.toThrow();
    });

    it('should handle rapid navigation state changes', () => {
      const {result} = renderHook(() => useWebViewEventHandler());

      const navStates = [
        {url: 'https://example1.com', loading: true},
        {url: 'https://example2.com', loading: false},
        {url: 'https://example3.com', loading: false},
      ];

      expect(() => {
        navStates.forEach(state => {
          result.current.navigationEventHandler(state as any);
        });
      }).not.toThrow();
    });
  });
});
