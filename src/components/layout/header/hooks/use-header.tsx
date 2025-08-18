import {useCallback, useEffect, useState, useMemo} from 'react';

// Internal imports
import {HeaderProps} from '../header.type';
import {getHeaderStyles} from '../header.style';
import {useApplicationConfig} from '../../../../shared/hooks/use-application-config';
import {useWebView} from '../../../../shared/hooks/use-web-view';
import Logger from '../../../../shared/utils/logger';
import {useCustomTheme} from '../../../../shared/hooks/use-custom-theme';
import {useThemedStyles} from '../../../../shared/hooks/use-themed-styles';
import {useSelector} from 'react-redux';
import {useFpi} from '../../../../shared/hooks/use-fpi';
import {ViewStyle} from 'react-native';
import {CustomValues} from '../../../../app/types/custom-values.type';

// ============================
// CONSTANTS
// ============================

/** Component identifier for logging */
const COMPONENT_TAG = 'useHeader';

// ============================
// TYPES
// ============================

/** Navigation display modes */
type NavigationMode = 'menu' | 'back' | 'custom' | 'none';

/** Hook return type */
export interface UseHeaderReturn {
  // Theme and styles
  theme: ReturnType<typeof useCustomTheme>;
  styles: ReturnType<typeof getHeaderStyles>;

  // Application data
  logo: string;

  // Navigation state
  navigationMode: NavigationMode;
  showMenu: boolean;
  showBack: boolean;

  // Event handlers
  onMenuClick: () => void;
  onBackClick: () => void;

  // Memoized styles
  headerContainerStyles: ViewStyle[];

  webviewNavigation: boolean;
}

/**
 * Custom hook for Header component logic
 *
 * Manages all header-related state, navigation logic, and event handling
 */
export const useHeader = (props: HeaderProps): UseHeaderReturn => {
  // ============================
  // HOOKS & STATE
  // ============================

  const theme = useCustomTheme();
  const styles = useThemedStyles(getHeaderStyles);
  const {logo} = useApplicationConfig();

  const {currentPath, goBackInWebView, canGoBackInWebView, currentWebViewRef} =
    useWebView();
  const {fpi} = useFpi();
  const customValues: CustomValues = useSelector(fpi?.getters?.CUSTOM_VALUE);

  // Destructure props to avoid dependency issues
  const {onLeftIconClick, leftIcon, style} = props;

  // Navigation state
  const [navigationMode, setNavigationMode] = useState<NavigationMode>('menu');

  // ============================
  // MEMOIZED VALUES
  // ============================

  /**
   * Memoized header container styles
   */
  const headerContainerStyles = useMemo(() => {
    const combinedStyles: ViewStyle[] = [styles.headerContainer, style || {}];
    Logger.debug(COMPONENT_TAG, 'Header container styles calculated', {
      hasCustomStyle: !!style,
    });
    return combinedStyles;
  }, [styles.headerContainer, style]);

  /**
   * Determine if menu should be shown
   */
  const showMenu = useMemo(() => {
    return navigationMode === 'menu' && !leftIcon;
  }, [navigationMode, leftIcon]);

  /**
   * Determine if back button should be shown
   */
  const showBack = useMemo(() => {
    return navigationMode === 'back' && !leftIcon;
  }, [navigationMode, leftIcon]);

  // ============================
  // EVENT HANDLERS
  // ============================

  /**
   * Handle menu button click
   */
  const onMenuClick = useCallback(() => {
    Logger.info(COMPONENT_TAG, 'Menu button clicked');
    if (onLeftIconClick) {
      onLeftIconClick();
    }
  }, [onLeftIconClick]);

  /**
   * Handle back button click
   */
  const onBackClick = useCallback(() => {
    Logger.info(COMPONENT_TAG, 'Back button clicked');
    if (onLeftIconClick) {
      onLeftIconClick();
    } else if (canGoBackInWebView()) {
      goBackInWebView();
    }
  }, [canGoBackInWebView, goBackInWebView, onLeftIconClick]);

  // ============================
  // NAVIGATION LOGIC
  // ============================

  /**
   * Determine navigation mode based on current path
   */
  useEffect(() => {
    try {
      if (leftIcon) {
        setNavigationMode('custom');
      } else if (!canGoBackInWebView()) {
        setNavigationMode('menu');
      } else {
        setNavigationMode('back');
      }
    } catch (error) {
      Logger.error(COMPONENT_TAG, 'Error parsing current path', {
        currentPath,
        error: error instanceof Error ? error.message : 'Unknown error',
      });
      setNavigationMode('menu');
    }
  }, [currentPath, leftIcon, canGoBackInWebView, currentWebViewRef]);

  // ============================
  // RETURN
  // ============================

  return {
    theme,
    styles,
    logo: logo || '',
    navigationMode,
    showMenu,
    showBack,
    onMenuClick,
    onBackClick,
    headerContainerStyles,
    webviewNavigation: customValues?.webview_navigation || false,
  };
};
