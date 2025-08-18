import {useRef, useEffect, useCallback} from 'react';
import {createNavigationContainerRef} from '@react-navigation/native';
import {useFpi} from './use-fpi';
import {useSelector} from 'react-redux';
import {THEME_DATA} from '../../graphql/queries/theme.query';
import {useApplicationConfig} from './use-application-config';
import Logger from '../utils/logger';
import {URL} from 'react-native-url-polyfill';
import {RootState} from '../../app/types/use-application-client.type';
import {RootStackParamList} from '../../navigation/types/root-router.type';
// ============================
// CONSTANTS
// ============================

/** Hook identifier for logging */
const HOOK_TAG = 'useNavigationTracker';

/** Path segment types for routing */
const PATH_TYPES = {
  CUSTOM: 'c',
  SECTIONS: 'sections',
  PAGE: 'page',
} as const;

/** Default page values */
const DEFAULT_PAGES = {
  HOME: 'home',
  SECTIONS: 'sections',
  PAGE: 'page',
} as const;

// ============================
// TYPES
// ============================

/** Page value and parameters structure */
interface PageValueResult {
  pageValue: string;
  params?: Record<string, string>;
}

/** Route structure for navigation tracking */
interface NavigationRoute {
  name: string;
  params?: {
    pageValue?: string;
    [key: string]: any;
  };
}

/**
 * Navigation Tracker Hook
 *
 * A comprehensive navigation tracking utility that provides:
 * - 🧭 Route change detection and tracking
 * - 📊 Page value extraction from URLs
 * - 🎨 Theme data fetching for section pages
 * - 📈 Navigation analytics and logging
 * - 🔄 URL parsing and parameter extraction
 * - 🎯 TypeScript support with detailed types
 * - 🚀 Performance optimizations with memoization
 */
export const navigationRef = createNavigationContainerRef<RootStackParamList>();

export function useNavigationTracker() {
  // ============================
  // HOOKS & STATE
  // ============================

  const lastRouteNameRef = useRef<string | undefined>('');
  const {fpi} = useFpi();
  const theme: RootState['theme']['theme'] = useSelector(fpi?.getters?.THEME);
  const {webSiteDomain} = useApplicationConfig();

  // ============================
  // HELPER FUNCTIONS
  // ============================

  /**
   * Extract page value and parameters from a URL path
   * Handles different path types: custom, sections, pages, and default routes
   */
  const getPageValueFromPath = useCallback(
    (path: string): PageValueResult => {
      Logger.debug(HOOK_TAG, 'Extracting page value from path', {
        path,
        webSiteDomain,
      });

      try {
        // Ensure we can safely use the URL constructor
        if (!path.includes('http')) {
          path = 'https://' + webSiteDomain + path;
        }
        const url = new URL(path); // base is needed for relative URLs

        const pathname = url.pathname.replace(/^\/+|\/+$/g, ''); // trim leading/trailing slashes
        const segments = pathname.split('/').filter(Boolean); // non-empty parts
        const params: Record<string, string> = {};

        Logger.debug(HOOK_TAG, 'URL parsed', {
          pathname,
          segments,
          searchParams: url.search,
        });

        // Parse query string parameters
        for (const [key, value] of url.searchParams.entries()) {
          params[key] = value;
        }

        // Handle different path types
        if (segments[0] === PATH_TYPES.CUSTOM) {
          // Custom page - join all segments with ':::'
          const customPath = segments.join(':::');
          Logger.debug(HOOK_TAG, 'Custom page detected', {
            customPath,
          });
          return {pageValue: customPath};
        }

        if (segments[0] === PATH_TYPES.SECTIONS) {
          // Sections page - use second segment or default
          const sectionValue = segments[1] ?? DEFAULT_PAGES.SECTIONS;
          Logger.debug(HOOK_TAG, 'Sections page detected', {
            sectionValue,
          });
          return {pageValue: sectionValue};
        }

        if (segments[0] === PATH_TYPES.PAGE) {
          // Page route - use second segment or default
          const pageValue = segments[1] ?? DEFAULT_PAGES.PAGE;
          Logger.debug(HOOK_TAG, 'Page route detected', {
            pageValue,
          });
          return {pageValue};
        }

        // Default: system or home page
        if (segments.length > 1 && !url.search) {
          params.id = segments[1];
          Logger.debug(HOOK_TAG, 'Default route with ID', {
            id: segments[1],
          });
        }

        const pageValue = segments[0] || DEFAULT_PAGES.HOME;
        const result: PageValueResult = {
          pageValue,
          ...(Object.keys(params).length ? {params} : {}),
        };

        Logger.debug(HOOK_TAG, 'Page value extracted', {
          result,
        });

        return result;
      } catch (error) {
        Logger.error(HOOK_TAG, 'Error extracting page value from path', {
          path,
          error: error instanceof Error ? error.message : 'Unknown error',
        });

        // Return default home page on error
        return {pageValue: DEFAULT_PAGES.HOME};
      }
    },
    [webSiteDomain],
  );

  // ============================
  // EVENT HANDLERS
  // ============================

  /**
   * Handle route changes and trigger theme data fetching for section pages
   */
  const onRouteChange = useCallback(
    async (route: NavigationRoute) => {
      Logger.info(HOOK_TAG, 'Route change detected', {
        routeName: route.name,
        hasPageValue: !!route.params?.pageValue,
      });

      if (route.name === 'SectionPage' && route.params?.pageValue) {
        const pageValueResult = getPageValueFromPath(route.params.pageValue);

        Logger.debug(HOOK_TAG, 'Section page detected, fetching theme data', {
          pageValue: pageValueResult.pageValue,
          themeId: theme?.id,
        });

        try {
          await fpi.executeGQL(THEME_DATA, {
            themeId: theme?.id,
            pageValue: pageValueResult.pageValue,
          });

          Logger.info(HOOK_TAG, 'Theme data fetched successfully', {
            pageValue: pageValueResult.pageValue,
            themeId: theme?.id,
          });
        } catch (error) {
          Logger.error(HOOK_TAG, 'Failed to fetch theme data', {
            pageValue: pageValueResult.pageValue,
            themeId: theme?.id,
            error: error instanceof Error ? error.message : 'Unknown error',
          });
        }
      } else {
        Logger.debug(HOOK_TAG, 'Non-section page, skipping theme data fetch', {
          routeName: route.name,
        });
      }
    },
    [fpi, getPageValueFromPath, theme?.id],
  );

  // ============================
  // EFFECTS
  // ============================

  /**
   * Set up navigation state listener to track route changes
   */
  useEffect(() => {
    Logger.debug(HOOK_TAG, 'Setting up navigation state listener');

    const unsubscribe = navigationRef.addListener('state', () => {
      const currentRoute = navigationRef.getCurrentRoute();

      if (
        currentRoute?.name &&
        lastRouteNameRef.current !== currentRoute.name
      ) {
        Logger.debug(HOOK_TAG, 'Navigation state changed', {
          previousRoute: lastRouteNameRef.current,
          currentRoute: currentRoute.name,
        });

        lastRouteNameRef.current = currentRoute.name;
        onRouteChange(currentRoute);
      }
    });

    Logger.debug(HOOK_TAG, 'Navigation state listener set up successfully');

    // Cleanup function
    return () => {
      Logger.debug(HOOK_TAG, 'Cleaning up navigation state listener');
      unsubscribe();
    };
  }, [onRouteChange]);
}
