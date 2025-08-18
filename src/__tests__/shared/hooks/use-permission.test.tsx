import {renderHook, act} from '@testing-library/react-native';
import {Platform} from 'react-native';
import {PERMISSIONS, RESULTS} from 'react-native-permissions';
import {usePermission} from '../../../shared/hooks/use-permission';
import Logger from '../../../shared/utils/logger';

// Mock react-native-permissions
jest.mock('react-native-permissions', () => ({
  PERMISSIONS: {
    IOS: {
      CAMERA: 'ios.permission.CAMERA',
      LOCATION_WHEN_IN_USE: 'ios.permission.LOCATION_WHEN_IN_USE',
    },
    ANDROID: {
      CAMERA: 'android.permission.CAMERA',
      ACCESS_FINE_LOCATION: 'android.permission.ACCESS_FINE_LOCATION',
    },
  },
  RESULTS: {
    UNAVAILABLE: 'unavailable',
    DENIED: 'denied',
    BLOCKED: 'blocked',
    GRANTED: 'granted',
    LIMITED: 'limited',
  },
  check: jest.fn(),
  request: jest.fn(),
  openSettings: jest.fn(),
}));

// Mock the logger
jest.mock('../../../shared/utils/logger', () => ({
  info: jest.fn(),
  warn: jest.fn(),
  error: jest.fn(),
}));

// Mock Platform
jest.mock('react-native', () => ({
  Platform: {
    OS: 'ios',
  },
}));

const mockCheck = require('react-native-permissions').check as jest.Mock;
const mockRequest = require('react-native-permissions').request as jest.Mock;
const mockOpenSettings = require('react-native-permissions')
  .openSettings as jest.Mock;
const mockLogger = Logger as jest.Mocked<typeof Logger>;

describe('usePermission', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    Platform.OS = 'ios';
  });

  describe('getCameraPermission', () => {
    it('should return true when camera permission is already granted', async () => {
      mockCheck.mockResolvedValue(RESULTS.GRANTED);

      const {result} = renderHook(() => usePermission());
      const permission = await act(async () => {
        return await result.current.getCameraPermission();
      });

      expect(permission).toBe(true);
      expect(mockCheck).toHaveBeenCalledWith(PERMISSIONS.IOS.CAMERA);
      expect(mockLogger.info).toHaveBeenCalledWith(
        'Permission',
        '✅ Camera permission already granted',
      );
    });

    it('should request and return true when camera permission is granted after request', async () => {
      mockCheck.mockResolvedValue(RESULTS.DENIED);
      mockRequest.mockResolvedValue(RESULTS.GRANTED);

      const {result} = renderHook(() => usePermission());
      const permission = await act(async () => {
        return await result.current.getCameraPermission();
      });

      expect(permission).toBe(true);
      expect(mockCheck).toHaveBeenCalledWith(PERMISSIONS.IOS.CAMERA);
      expect(mockRequest).toHaveBeenCalledWith(PERMISSIONS.IOS.CAMERA);
      expect(mockLogger.info).toHaveBeenCalledWith(
        'Permission',
        '⚠️ Camera permission not granted, requesting...',
      );
    });

    it('should return false when camera permission is denied after request', async () => {
      mockCheck.mockResolvedValue(RESULTS.DENIED);
      mockRequest.mockResolvedValue(RESULTS.DENIED);

      const {result} = renderHook(() => usePermission());
      const permission = await act(async () => {
        return await result.current.getCameraPermission();
      });

      expect(permission).toBe(false);
      expect(mockCheck).toHaveBeenCalledWith(PERMISSIONS.IOS.CAMERA);
      expect(mockRequest).toHaveBeenCalledWith(PERMISSIONS.IOS.CAMERA);
    });

    it('should return false and open settings when camera permission is blocked', async () => {
      mockCheck.mockResolvedValue(RESULTS.BLOCKED);
      mockOpenSettings.mockResolvedValue(undefined);

      const {result} = renderHook(() => usePermission());
      const permission = await act(async () => {
        return await result.current.getCameraPermission();
      });

      expect(permission).toBe(false);
      expect(mockCheck).toHaveBeenCalledWith(PERMISSIONS.IOS.CAMERA);
      expect(mockOpenSettings).toHaveBeenCalled();
      expect(mockLogger.warn).toHaveBeenCalledWith(
        'Permission',
        '⛔ Camera permission blocked. Redirecting to settings...',
      );
    });

    it('should return false when camera feature is unavailable', async () => {
      mockCheck.mockResolvedValue(RESULTS.UNAVAILABLE);

      const {result} = renderHook(() => usePermission());
      const permission = await act(async () => {
        return await result.current.getCameraPermission();
      });

      expect(permission).toBe(false);
      expect(mockCheck).toHaveBeenCalledWith(PERMISSIONS.IOS.CAMERA);
      expect(mockLogger.info).toHaveBeenCalledWith(
        'Permission',
        '❌ Camera feature is not available on this device',
      );
    });

    it('should return true when camera permission is limited', async () => {
      mockCheck.mockResolvedValue(RESULTS.LIMITED);

      const {result} = renderHook(() => usePermission());
      const permission = await act(async () => {
        return await result.current.getCameraPermission();
      });

      expect(permission).toBe(true);
      expect(mockCheck).toHaveBeenCalledWith(PERMISSIONS.IOS.CAMERA);
      expect(mockLogger.info).toHaveBeenCalledWith(
        'Permission',
        '📱 Camera permission granted but with limitations',
      );
    });

    it('should return false and log error when permission check fails', async () => {
      const error = new Error('Permission check failed');
      mockCheck.mockRejectedValue(error);

      const {result} = renderHook(() => usePermission());
      const permission = await act(async () => {
        return await result.current.getCameraPermission();
      });

      expect(permission).toBe(false);
      expect(mockLogger.error).toHaveBeenCalledWith(
        'Permission',
        'Camera permission check error:',
        error,
      );
    });

    it('should use Android permissions when platform is Android', async () => {
      Platform.OS = 'android';
      mockCheck.mockResolvedValue(RESULTS.GRANTED);

      const {result} = renderHook(() => usePermission());
      const permission = await act(async () => {
        return await result.current.getCameraPermission();
      });

      expect(permission).toBe(true);
      expect(mockCheck).toHaveBeenCalledWith(PERMISSIONS.ANDROID.CAMERA);
    });
  });

  describe('getLocationPermission', () => {
    it('should return true when location permission is already granted', async () => {
      mockCheck.mockResolvedValue(RESULTS.GRANTED);

      const {result} = renderHook(() => usePermission());
      const permission = await act(async () => {
        return await result.current.getLocationPermission();
      });

      expect(permission).toBe(true);
      expect(mockCheck).toHaveBeenCalledWith(
        PERMISSIONS.IOS.LOCATION_WHEN_IN_USE,
      );
      expect(mockLogger.info).toHaveBeenCalledWith(
        'Permission',
        '✅ Location permission already granted',
      );
    });

    it('should request and return true when location permission is granted after request', async () => {
      mockCheck.mockResolvedValue(RESULTS.DENIED);
      mockRequest.mockResolvedValue(RESULTS.GRANTED);

      const {result} = renderHook(() => usePermission());
      const permission = await act(async () => {
        return await result.current.getLocationPermission();
      });

      expect(permission).toBe(true);
      expect(mockCheck).toHaveBeenCalledWith(
        PERMISSIONS.IOS.LOCATION_WHEN_IN_USE,
      );
      expect(mockRequest).toHaveBeenCalledWith(
        PERMISSIONS.IOS.LOCATION_WHEN_IN_USE,
      );
      expect(mockLogger.info).toHaveBeenCalledWith(
        'Permission',
        '⚠️ Location permission not granted, requesting...',
      );
    });

    it('should return false when location permission is denied after request', async () => {
      mockCheck.mockResolvedValue(RESULTS.DENIED);
      mockRequest.mockResolvedValue(RESULTS.DENIED);

      const {result} = renderHook(() => usePermission());
      const permission = await act(async () => {
        return await result.current.getLocationPermission();
      });

      expect(permission).toBe(false);
      expect(mockCheck).toHaveBeenCalledWith(
        PERMISSIONS.IOS.LOCATION_WHEN_IN_USE,
      );
      expect(mockRequest).toHaveBeenCalledWith(
        PERMISSIONS.IOS.LOCATION_WHEN_IN_USE,
      );
    });

    it('should return false and open settings when location permission is blocked', async () => {
      mockCheck.mockResolvedValue(RESULTS.BLOCKED);
      mockOpenSettings.mockResolvedValue(undefined);

      const {result} = renderHook(() => usePermission());
      const permission = await act(async () => {
        return await result.current.getLocationPermission();
      });

      expect(permission).toBe(false);
      expect(mockCheck).toHaveBeenCalledWith(
        PERMISSIONS.IOS.LOCATION_WHEN_IN_USE,
      );
      expect(mockOpenSettings).toHaveBeenCalled();
      expect(mockLogger.warn).toHaveBeenCalledWith(
        'Permission',
        '⛔ Permission blocked. Redirecting to settings...',
      );
    });

    it('should return false when location feature is unavailable', async () => {
      mockCheck.mockResolvedValue(RESULTS.UNAVAILABLE);

      const {result} = renderHook(() => usePermission());
      const permission = await act(async () => {
        return await result.current.getLocationPermission();
      });

      expect(permission).toBe(false);
      expect(mockCheck).toHaveBeenCalledWith(
        PERMISSIONS.IOS.LOCATION_WHEN_IN_USE,
      );
      expect(mockLogger.info).toHaveBeenCalledWith(
        'Permission',
        '❌ Location feature is not available on this device',
      );
    });

    it('should return true when location permission is limited', async () => {
      mockCheck.mockResolvedValue(RESULTS.LIMITED);

      const {result} = renderHook(() => usePermission());
      const permission = await act(async () => {
        return await result.current.getLocationPermission();
      });

      expect(permission).toBe(true);
      expect(mockCheck).toHaveBeenCalledWith(
        PERMISSIONS.IOS.LOCATION_WHEN_IN_USE,
      );
      expect(mockLogger.info).toHaveBeenCalledWith(
        'Permission',
        '📱 Location permission granted but with limitations',
      );
    });

    it('should return false and log error when location permission check fails', async () => {
      const error = new Error('Location permission check failed');
      mockCheck.mockRejectedValue(error);

      const {result} = renderHook(() => usePermission());
      const permission = await act(async () => {
        return await result.current.getLocationPermission();
      });

      expect(permission).toBe(false);
      expect(mockLogger.error).toHaveBeenCalledWith(
        'Permission',
        'Location permission check error:',
        error,
      );
    });

    it('should use Android location permissions when platform is Android', async () => {
      Platform.OS = 'android';
      mockCheck.mockResolvedValue(RESULTS.GRANTED);

      const {result} = renderHook(() => usePermission());
      const permission = await act(async () => {
        return await result.current.getLocationPermission();
      });

      expect(permission).toBe(true);
      expect(mockCheck).toHaveBeenCalledWith(
        PERMISSIONS.ANDROID.ACCESS_FINE_LOCATION,
      );
    });

    it('should handle openSettings failure gracefully', async () => {
      mockCheck.mockResolvedValue(RESULTS.BLOCKED);
      const settingsError = new Error('Failed to open settings');
      mockOpenSettings.mockRejectedValue(settingsError);

      const {result} = renderHook(() => usePermission());
      const permission = await act(async () => {
        return await result.current.getLocationPermission();
      });

      expect(permission).toBe(false);
      expect(mockOpenSettings).toHaveBeenCalled();
      expect(mockLogger.error).toHaveBeenCalledWith(
        'Permission',
        'Failed to open settings',
      );
    });
  });

  describe('Platform-specific behavior', () => {
    it('should use correct iOS permissions for camera', async () => {
      Platform.OS = 'ios';
      mockCheck.mockResolvedValue(RESULTS.GRANTED);

      const {result} = renderHook(() => usePermission());
      await act(async () => {
        await result.current.getCameraPermission();
      });

      expect(mockCheck).toHaveBeenCalledWith(PERMISSIONS.IOS.CAMERA);
    });

    it('should use correct Android permissions for camera', async () => {
      Platform.OS = 'android';
      mockCheck.mockResolvedValue(RESULTS.GRANTED);

      const {result} = renderHook(() => usePermission());
      await act(async () => {
        await result.current.getCameraPermission();
      });

      expect(mockCheck).toHaveBeenCalledWith(PERMISSIONS.ANDROID.CAMERA);
    });

    it('should use correct iOS permissions for location', async () => {
      Platform.OS = 'ios';
      mockCheck.mockResolvedValue(RESULTS.GRANTED);

      const {result} = renderHook(() => usePermission());
      await act(async () => {
        await result.current.getLocationPermission();
      });

      expect(mockCheck).toHaveBeenCalledWith(
        PERMISSIONS.IOS.LOCATION_WHEN_IN_USE,
      );
    });

    it('should use correct Android permissions for location', async () => {
      Platform.OS = 'android';
      mockCheck.mockResolvedValue(RESULTS.GRANTED);

      const {result} = renderHook(() => usePermission());
      await act(async () => {
        await result.current.getLocationPermission();
      });

      expect(mockCheck).toHaveBeenCalledWith(
        PERMISSIONS.ANDROID.ACCESS_FINE_LOCATION,
      );
    });
  });

  describe('Hook structure', () => {
    it('should return both permission functions', () => {
      const {result} = renderHook(() => usePermission());

      expect(result.current).toHaveProperty('getCameraPermission');
      expect(result.current).toHaveProperty('getLocationPermission');
      expect(typeof result.current.getCameraPermission).toBe('function');
      expect(typeof result.current.getLocationPermission).toBe('function');
    });
  });
});
