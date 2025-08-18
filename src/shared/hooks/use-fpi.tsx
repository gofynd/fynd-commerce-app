import {useContext} from 'react';
import ApplicationStore from 'fdk-store/lib/store';
import {FpiContext} from '../providers/fpi-provider';
import Logger from '../utils/logger';

// Constants
const TAG = 'useFpi';

/**
 * Custom hook to access the FPI (Fynd Platform Integration) client from context
 *
 * This hook provides access to the ApplicationStore instance that contains
 * all the FPI functionality for interacting with the Fynd platform.
 *
 * @returns {Object} Object containing the FPI client instance
 * @returns {ApplicationStore} returns.fpi - The FPI client instance
 *
 * @throws {Error} Throws an error if used outside of FpiProvider context
 *
 * @example
 * ```tsx
 * const { fpi } = useFpi();
 *
 * // Use fpi to interact with the platform
 * const products = await fpi.catalog.getProducts();
 * ```
 */
export const useFpi = (): {fpi: ApplicationStore} => {
  Logger.debug(TAG, 'Accessing FPI context');

  try {
    const context = useContext(FpiContext);

    if (!context) {
      const error = 'useFpi must be used within an FpiProvider';
      Logger.error(TAG, error);
      throw new Error(error);
    }

    if (!context.fpi) {
      const error = 'FPI client is not initialized';
      Logger.error(TAG, error);
      throw new Error(error);
    }

    Logger.debug(TAG, 'FPI context accessed successfully');
    return {fpi: context.fpi};
  } catch (error) {
    Logger.error(TAG, 'Failed to access FPI context', {error});
    throw error;
  }
};
