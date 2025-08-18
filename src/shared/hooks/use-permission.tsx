import {Platform} from 'react-native';
import {
  PERMISSIONS,
  request,
  RESULTS,
  check,
  openSettings,
} from 'react-native-permissions';
import Logger from '../utils/logger';

export const usePermission = () => {
  const getCameraPermission = async (): Promise<boolean> => {
    const permission =
      Platform.OS === 'ios'
        ? PERMISSIONS.IOS.CAMERA
        : PERMISSIONS.ANDROID.CAMERA;

    try {
      const status = await check(permission);

      switch (status) {
        case RESULTS.GRANTED:
          Logger.info('Permission', '✅ Camera permission already granted');
          return true;

        case RESULTS.DENIED:
          Logger.info(
            'Permission',
            '⚠️ Camera permission not granted, requesting...',
          );
          const newStatus = await request(permission);
          return newStatus === RESULTS.GRANTED;

        case RESULTS.BLOCKED:
          Logger.warn(
            'Permission',
            '⛔ Camera permission blocked. Redirecting to settings...',
          );
          openSettings().catch(() => {
            Logger.error('Permission', 'Failed to open settings');
          });
          return false;

        case RESULTS.UNAVAILABLE:
          Logger.info(
            'Permission',
            '❌ Camera feature is not available on this device',
          );
          return false;

        case RESULTS.LIMITED:
          Logger.info(
            'Permission',
            '📱 Camera permission granted but with limitations',
          );
          return true;

        default:
          Logger.warn(
            'Permission',
            `Unhandled camera permission status: ${status}`,
          );
          return false;
      }
    } catch (error) {
      Logger.error('Permission', 'Camera permission check error:', error);
      return false;
    }
  };

  const getLocationPermission = async (): Promise<boolean> => {
    const permission =
      Platform.OS === 'ios'
        ? PERMISSIONS.IOS.LOCATION_WHEN_IN_USE
        : PERMISSIONS.ANDROID.ACCESS_FINE_LOCATION;

    try {
      const status = await check(permission);

      switch (status) {
        case RESULTS.GRANTED:
          Logger.info('Permission', '✅ Location permission already granted');
          return true;

        case RESULTS.DENIED:
          Logger.info(
            'Permission',
            '⚠️ Location permission not granted, requesting...',
          );
          const newStatus = await request(permission);
          return newStatus === RESULTS.GRANTED;

        case RESULTS.BLOCKED:
          Logger.warn(
            'Permission',
            '⛔ Permission blocked. Redirecting to settings...',
          );
          openSettings().catch(() => {
            Logger.error('Permission', 'Failed to open settings');
          });
          return false;

        case RESULTS.UNAVAILABLE:
          Logger.info(
            'Permission',
            '❌ Location feature is not available on this device',
          );
          return false;

        case RESULTS.LIMITED:
          Logger.info(
            'Permission',
            '📱 Location permission granted but with limitations',
          );
          return true;

        default:
          Logger.warn(
            'Permission',
            `Unhandled location permission status: ${status}`,
          );
          return false;
      }
    } catch (error) {
      Logger.error('Permission', 'Location permission check error:', error);
      return false;
    }
  };

  return {getCameraPermission, getLocationPermission};
};
