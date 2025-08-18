import {renderHook} from '@testing-library/react-native';
import {useNavigate} from '../../../shared/hooks/use-navigate';
import Logger from '../../../shared/utils/logger';
import {
  mockedNavigate,
  mockedReset,
  resetAllMocks,
  setupCommonMocks,
} from '../../test-utils';

jest.mock('../../../shared/hooks/use-web-view', () => ({
  useWebView: jest.fn(() => ({
    navigateToWebUrl: jest.fn(),
    setCurrentWebViewRef: jest.fn(),
  })),
}));

describe('useNavigate', () => {
  beforeEach(() => {
    setupCommonMocks();
  });

  afterEach(() => {
    resetAllMocks();
  });

  describe('navigate', () => {
    it('should navigate to a screen with params', () => {
      const {result} = renderHook(() => useNavigate());

      const screenName: any = 'HomeScreen';
      const params = {id: 123, title: 'Test'};

      result.current.navigate(screenName, params);

      expect(mockedNavigate).toHaveBeenCalledWith(screenName, params);
      expect(Logger.info).toHaveBeenCalledWith(
        'useNavigate',
        'Navigation initiated',
        expect.objectContaining({
          route: screenName,
          hasParams: true,
          isArray: false,
        }),
      );
    });

    it('should navigate to a screen without params', () => {
      const {result} = renderHook(() => useNavigate());

      const screenName: any = 'HomeScreen';

      result.current.navigate(screenName);

      expect(mockedNavigate).toHaveBeenCalledWith(screenName, undefined);
      expect(Logger.info).toHaveBeenCalledWith(
        'useNavigate',
        'Navigation initiated',
        expect.objectContaining({
          route: screenName,
          hasParams: false,
          isArray: false,
        }),
      );
    });

    it('should handle navigation errors gracefully', () => {
      const {result} = renderHook(() => useNavigate());

      const error = new Error('Navigation failed');
      mockedNavigate.mockImplementation(() => {
        throw error;
      });

      expect(() => {
        result.current.navigate('ErrorScreen' as any);
      }).not.toThrow();

      expect(Logger.error).toHaveBeenCalledWith(
        'useNavigate',
        'Navigation error',
        expect.objectContaining({
          error: error,
        }),
      );
    });
  });

  describe('navigationReset', () => {
    it('should reset navigation to a specific screen', () => {
      const {result} = renderHook(() => useNavigate());

      const screenName: any = 'LoginScreen';
      const params = {redirectUrl: '/home'};

      result.current.navigationReset(screenName, params);

      expect(mockedReset).toHaveBeenCalledWith({
        index: 0,
        routes: [{name: screenName, params}],
      });
      expect(Logger.debug).toHaveBeenCalledWith(
        'useNavigate',
        'Executing navigation reset',
        expect.objectContaining({
          routeName: screenName,
          hasParams: true,
        }),
      );
    });

    it('should reset navigation without params', () => {
      const {result} = renderHook(() => useNavigate());

      const screenName: any = 'LoginScreen';

      result.current.navigationReset(screenName);

      expect(mockedReset).toHaveBeenCalledWith({
        index: 0,
        routes: [{name: screenName, params: undefined}],
      });
    });
  });

  describe('navigateToWeb', () => {
    it('should navigate to web URL when no native mapping exists', () => {
      const {result} = renderHook(() => useNavigate());

      const url = 'https://example.com/page';

      result.current.navigateToWeb(url);

      expect(Logger.info).toHaveBeenCalledWith(
        'useNavigate',
        'Web navigation initiated',
        {url: '/page', hasNativeMapping: false},
      );
    });

    it('should use native route when mapping exists', () => {
      const {result} = renderHook(() => useNavigate());

      const url = 'auth/login';

      result.current.navigateToWeb(url);

      expect(Logger.info).toHaveBeenCalledWith(
        'useNavigate',
        'Web navigation initiated',
        {url, hasNativeMapping: true},
      );
    });
  });

  describe('Hook structure', () => {
    it('should return all navigation functions', () => {
      const {result} = renderHook(() => useNavigate());

      expect(result.current).toHaveProperty('navigate');
      expect(result.current).toHaveProperty('navigationReset');
      expect(result.current).toHaveProperty('navigateToWeb');

      expect(typeof result.current.navigate).toBe('function');
      expect(typeof result.current.navigationReset).toBe('function');
      expect(typeof result.current.navigateToWeb).toBe('function');
    });

    it('should return function references', () => {
      const {result} = renderHook(() => useNavigate());

      expect(typeof result.current.navigate).toBe('function');
      expect(typeof result.current.navigationReset).toBe('function');
      expect(typeof result.current.navigateToWeb).toBe('function');
    });
  });

  describe('Integration scenarios', () => {
    it('should handle navigation with complex params', () => {
      const {result} = renderHook(() => useNavigate());

      const complexParams = {
        user: {id: 1, name: 'John'},
        settings: {theme: 'dark', language: 'en'},
        metadata: {timestamp: Date.now()},
      };

      result.current.navigate('ProfileScreen' as any, complexParams);

      expect(mockedNavigate).toHaveBeenCalledWith(
        'ProfileScreen',
        complexParams,
      );
    });
  });
});
