import React, {useEffect, useState, useMemo, createContext} from 'react';
import ApplicationStore from 'fdk-store/lib/store';
import {
  FpiContextType,
  FpiProviderProps,
} from '../../app/types/fpi-provider.type';
import Logger from '../utils/logger';

// Constants
const TAG = 'FpiProvider';

/**
 * Context interface for FPI (Fynd Platform Integration) provider
 */

/**
 * FPI Context for providing FPI client to child components
 */
export const FpiContext = createContext<FpiContextType>({fpi: null});

/**
 * FPI Provider component that manages and provides FPI client to the application
 *
 * This provider:
 * - Manages the FPI client state
 * - Updates the FPI client when the prop changes
 * - Provides the FPI client to all child components through context
 * - Handles client initialization and updates
 *
 * @param {FpiProviderProps} props - The provider props
 * @param {ApplicationStore | null} props.fpiClient - The FPI client instance
 * @param {React.ReactNode} props.children - Child components to wrap
 *
 * @example
 * ```tsx
 * <FpiProvider fpiClient={fpiInstance}>
 *   <App />
 * </FpiProvider>
 * ```
 */
export function FpiProvider({fpiClient, children}: FpiProviderProps) {
  Logger.debug(TAG, 'Initializing FPI Provider', {
    hasFpiClient: !!fpiClient,
    clientType: fpiClient ? typeof fpiClient : 'null',
  });

  // Initialize FPI state with the provided client
  const [fpi, setFpi] = useState<ApplicationStore | null>(fpiClient);

  // Update FPI state when fpiClient prop changes
  useEffect(() => {
    Logger.debug(TAG, 'FPI client prop changed', {
      newClient: !!fpiClient,
      clientType: fpiClient ? typeof fpiClient : 'null',
    });

    setFpi(fpiClient);
  }, [fpiClient]);

  // Memoize context value to prevent unnecessary re-renders
  const contextValue = useMemo(() => {
    Logger.debug(TAG, 'Creating context value', {
      hasFpi: !!fpi,
    });

    return {fpi};
  }, [fpi]);

  // Log provider render
  Logger.debug(TAG, 'Rendering FPI Provider', {
    hasFpi: !!fpi,
    hasChildren: !!children,
  });

  return (
    <FpiContext.Provider value={contextValue}>{children}</FpiContext.Provider>
  );
}
