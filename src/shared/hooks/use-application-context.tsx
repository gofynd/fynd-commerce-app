import {useCallback, useEffect, useState} from 'react';
import FPIClient from 'fdk-store';
import ApplicationStore from 'fdk-store/lib/store';
import {PLATFORM_CONFIG_QUERY} from '../../graphql/queries/platform-config.query';
import {
  APPLIED_THEME_QUERY,
  THEME_CONFIG_QUERY,
} from '../../graphql/queries/theme.query';
import {
  ApplicationContextProps,
  ApplicationContextResult,
} from '../../app/types/use-application-client.type';
import Logger from '../utils/logger';
import {GLOBAL_DATA} from '../../graphql/queries/application-config.query';
import {USER_DATA_QUERY} from '../../graphql/queries/user.query';

/**
 * useApplicationContext Hook
 *
 * Manages the initialization and lifecycle of the FPI (Fynd Platform Integration) client.
 * Handles client setup, initial data loading, and provides the client instance to the application.
 *
 * @param applicationID - The unique identifier for the application
 * @param applicationToken - Authentication token for the application
 * @param domain - Domain URL for the FPI service
 * @returns ApplicationContextResult containing FPI client, store, loading state, and error state
 */
export const useApplicationContext = ({
  applicationID,
  applicationToken,
  domain,
}: ApplicationContextProps): ApplicationContextResult => {
  // Log initialization parameters for debugging
  Logger.info('Initializing application context', {
    applicationID,
    hasToken: !!applicationToken,
    domain,
  });

  // State management for FPI client lifecycle
  const [fpiClient, setFpiClient] = useState<ApplicationStore | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  /**
   * Initializes the FPI client with the provided configuration
   * Creates a new FPIClient instance and stores it in state
   */
  const initializeFpiClient = useCallback(async () => {
    Logger.debug('Starting FPI client initialization', {
      applicationID,
      domain,
    });

    try {
      const {client} = new FPIClient({
        applicationID,
        applicationToken,
        domain,
        storeInitialData: {},
      });

      Logger.info('FPI client initialized successfully', {
        applicationID,
        hasClient: !!client,
      });

      setFpiClient(client);
    } catch (err) {
      const errorMessage =
        err instanceof Error ? err.message : 'Failed to initialize FPI client';

      Logger.error('FPI client initialization failed', {
        error: errorMessage,
        applicationID,
        domain,
      });

      setError(errorMessage);
      setIsLoading(false);
    }
  }, [applicationID, applicationToken, domain]);

  /**
   * Loads initial application data after FPI client is ready
   * Fetches platform configuration and theme data
   */
  const loadInitialData = useCallback(async () => {
    if (!fpiClient) {
      Logger.debug('Skipping initial data load - FPI client not ready', {
        applicationID,
        hasClient: !!fpiClient,
      });
      return;
    }

    Logger.info('Loading initial application data', {
      applicationID,
      hasClient: !!fpiClient,
    });

    try {
      // Load platform configuration
      Logger.debug('Fetching platform configuration', {
        applicationID,
        query: 'PLATFORM_CONFIG_QUERY',
      });
      await fpiClient.executeGQL(PLATFORM_CONFIG_QUERY, {});

      // Load applied theme data
      Logger.debug('Fetching applied theme data', {
        applicationID,
        query: 'APPLIED_THEME_QUERY',
      });
      const appliedThemeData = await fpiClient.executeGQL(
        APPLIED_THEME_QUERY,
        {},
      );

      // Load theme configuration if theme ID is available
      if (appliedThemeData?.data?.appliedTheme?.id) {
        Logger.debug('Fetching theme configuration', {
          themeId: appliedThemeData.data.appliedTheme.id,
          applicationID,
        });

        await fpiClient.executeGQL(THEME_CONFIG_QUERY, {
          themeId: appliedThemeData.data.appliedTheme.id,
        });

        await fpiClient.executeGQL(GLOBAL_DATA, {});
        await fpiClient.executeGQL(USER_DATA_QUERY, {});
      } else {
        Logger.warn(
          'No applied theme ID found, skipping theme configuration load',
          {
            applicationID,
            hasAppliedThemeData: !!appliedThemeData?.data?.appliedTheme,
          },
        );
        throw new Error('Unable to load theme configuration');
      }

      Logger.info('Initial data loaded successfully', {
        applicationID,
        hasThemeData: !!appliedThemeData?.data?.appliedTheme,
      });
    } catch (err) {
      const errorMessage =
        err instanceof Error ? err.message : 'Failed to load initial data';

      Logger.error('Initial data loading failed', {
        error: errorMessage,
        applicationID,
        hasClient: !!fpiClient,
      });

      setError(errorMessage);
    } finally {
      setIsLoading(false);
      Logger.debug('Initial data loading completed', {
        applicationID,
        isLoading: false,
        hasError: !!error,
      });
    }
  }, [fpiClient, applicationID, error]);

  // Initialize FPI client when component mounts or dependencies change
  useEffect(() => {
    Logger.debug('useEffect triggered for FPI client initialization', {
      applicationID,
      domain,
    });

    initializeFpiClient();
  }, [initializeFpiClient, applicationID, domain]);

  // Load initial data when FPI client becomes available
  useEffect(() => {
    if (fpiClient) {
      Logger.debug('FPI client ready, triggering initial data load', {
        applicationID,
        hasClient: !!fpiClient,
      });

      loadInitialData();
    }
  }, [fpiClient, loadInitialData, applicationID]);

  // Return FPI client and store as soon as they're available
  // Don't wait for data loading to complete
  if (fpiClient) {
    Logger.debug('Returning FPI client context', {
      applicationID,
      hasClient: !!fpiClient,
      isLoading,
      hasError: !!error,
    });

    return {
      fpi: fpiClient,
      // @ts-ignore - store is accessible but TypeScript doesn't know it
      store: fpiClient.store,
      isLoading,
      error,
    };
  }

  // Return null only if FPI client failed to initialize
  Logger.debug('Returning null context - FPI client not available', {
    applicationID,
    isLoading,
    hasError: !!error,
  });

  return {
    fpi: null,
    store: null,
    isLoading,
    error,
  };
};
