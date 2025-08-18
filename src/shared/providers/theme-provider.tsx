import React, {useCallback, useEffect, useMemo, useState} from 'react';
import {useSelector} from 'react-redux';
import {ListItem, ThemeDetail} from 'fdk-store/lib/types/graphql';
import {createContext} from 'react';
import {useFpi} from '../hooks/use-fpi';
import {
  ColorPalette,
  CustomTheme,
  ThemeProviderMergedGlobalConfig,
} from '../../app/types/theme.type';
import Logger from '../utils/logger';
import {
  normalScale,
  moderateScale,
  lineHeightScale,
  fontScale,
} from '../utils/scale';

/**
 * Default theme configuration with fallback values
 * Used when no theme is available or during initialization
 * All typography and spacing values are scaled responsively
 */
const defaultTheme: CustomTheme = {
  color: {} as ColorPalette,
  typography: {
    fontFamily: {
      regular: 'System',
      medium: 'System',
      bold: 'System',
    },
    fontSize: {
      xs: fontScale(10),
      sm: fontScale(12),
      base: fontScale(14),
      md: fontScale(16),
      lg: fontScale(18),
      xl: fontScale(20),
      xxl: fontScale(24),
      heading: fontScale(36),
    },
    fontWeight: {
      regular: 400,
      medium: 500,
      bold: 700,
    },
    lineHeight: {
      xs: lineHeightScale(10, 1.4),
      sm: lineHeightScale(12, 1.33),
      base: lineHeightScale(14, 1.43),
      md: lineHeightScale(16, 1.375),
      lg: lineHeightScale(18, 1.33),
      xl: lineHeightScale(20, 1.4),
      xxl: lineHeightScale(24, 1.33),
      heading: lineHeightScale(36, 1.11),
    },
    letterSpacing: {
      xs: moderateScale(0.2, 0.5),
      sm: moderateScale(0.3, 0.5),
      base: moderateScale(0.4, 0.5),
      md: moderateScale(0.5, 0.5),
      lg: moderateScale(0.6, 0.5),
      xl: moderateScale(0.8, 0.5),
      xxl: moderateScale(1.0, 0.5),
      heading: moderateScale(1.2, 0.5),
    },
  },
  spacing: {
    none: 0,
    xs: normalScale(4),
    sm: normalScale(8),
    md: normalScale(12),
    base: normalScale(16),
    lg: normalScale(20),
    xl: normalScale(24),
    xxl: normalScale(32),
    xxxl: normalScale(40),
  },
  radius: {
    button: normalScale(4),
    badge: normalScale(4),
    image: normalScale(4),
  },
  layout: {
    productImgAspectRatio: 0.8,
  },
};

/**
 * React Context for providing theme data throughout the application
 */
export const ThemeContext = createContext<CustomTheme>(defaultTheme);

/**
 * ThemeProvider Component
 *
 * Fetches theme configuration from the FPI store and provides it to the app via context.
 * Handles theme mapping, updates, and provides fallback values for missing theme data.
 *
 * @param children - React components that will have access to the theme context
 */
export const ThemeProvider: React.FC<{children: React.ReactNode}> = ({
  children,
}) => {
  // Get the FPI client instance for accessing store data
  const {fpi} = useFpi();

  // Get the current theme configuration from Redux store
  const themeConfig: ThemeDetail = useSelector(fpi?.getters?.THEME);

  // State to hold the current theme
  const [theme, setTheme] = useState<CustomTheme>(defaultTheme);

  const [loading, setLoading] = useState(true);

  /**
   * Extracts global configuration from theme config
   *
   * @param currentThemeConfig - The current theme configuration from store
   * @returns Global configuration object containing colors and other theme properties
   */
  const getGlobalConfig = useCallback(
    (currentThemeConfig: ThemeDetail): ThemeProviderMergedGlobalConfig => {
      Logger.info('Extracting global configuration from theme config', {
        hasConfig: !!currentThemeConfig?.config,
        configListLength: currentThemeConfig?.config?.list?.length || 0,
        currentConfig: currentThemeConfig?.config?.current,
      });

      const list = currentThemeConfig?.config?.list ?? [];
      const currentConfig = currentThemeConfig?.config?.current;

      const gSettings = list.find(
        (item: ListItem | null | undefined) =>
          !!item && item.name === currentConfig,
      );
      if (!gSettings) {
        Logger.warn('No global settings found for current config', {
          currentConfig,
          availableConfigs: list.map(item => item?.name).filter(Boolean),
        });
      }

      const globalConfig: ThemeProviderMergedGlobalConfig = {
        ...gSettings?.global_config?.custom?.props,
        ...gSettings?.global_config?.static?.props,
      };
      Logger.debug('Global configuration extracted', {
        hasGlobalConfig: !!globalConfig,
        hasColors: !!globalConfig?.palette,
        hasFonts: !!currentThemeConfig?.font,
      });

      return globalConfig;
    },
    [],
  );

  /**
   * Maps theme configuration to our CustomTheme structure
   *
   * @param colors - Color palette from theme config
   * @param fonts - Font configuration from theme config
   * @returns Mapped CustomTheme object with all color and typography properties
   */
  const createThemeMapping = useCallback(
    (
      colors: ThemeProviderMergedGlobalConfig,
      fonts: ThemeDetail['font'] | undefined,
    ): CustomTheme => {
      Logger.info('Creating theme mapping', {
        hasColors: !!colors,
        hasFonts: !!fonts,
        colorPaletteKeys: colors?.palette ? Object.keys(colors.palette) : [],
      });

      const generalColor = colors?.palette?.general_setting;
      const advanceColor = colors?.palette?.advance_setting;

      Logger.debug('Processing fonts configuration', {
        fonts,
        generalColorKeys: generalColor ? Object.keys(generalColor) : [],
        advanceColorKeys: advanceColor ? Object.keys(advanceColor) : [],
      });

      const mappedTheme = {
        color: {
          // Primary Colors
          primaryColor: generalColor?.button?.button_primary || '#4e3f09',
          secondaryColor: generalColor?.text?.text_heading || '#26201a',
          accentColor: generalColor?.theme?.theme_accent || '#e7dbc2',
          linkColor: generalColor?.button?.button_link || '#b1655b',

          // Background Colors
          bgColor: generalColor?.theme?.page_background || '#f8f8f8',
          pageBackground: generalColor?.theme?.page_background || '#f8f8f8',
          dialogBackground:
            advanceColor?.overlay_popup?.dialog_backgroung || '#ffffff',
          overlay: advanceColor?.overlay_popup?.overlay || '#14130e',
          headerBackground:
            generalColor?.header?.header_background || '#f3f3ed',
          footerBackground:
            generalColor?.footer?.footer_background || '#2c231e',
          footerBottomBackground:
            generalColor?.footer?.footer_bottom_background || '#231812',

          // Alert Backgrounds
          successBackground:
            advanceColor?.user_alerts?.success_background || '#c2dbc9',
          errorBackground:
            advanceColor?.user_alerts?.error_background || '#e6d5d5',
          informationBackground:
            advanceColor?.user_alerts?.info_background || '#ebd3bc',

          // Theme Accent Shades (Darker variants)
          themeAccent: generalColor?.theme?.theme_accent || '#e7dbc2',
          themeAccentD1: generalColor?.theme?.theme_accent_d1 || '#b9af9b',
          themeAccentD2: generalColor?.theme?.theme_accent_d2 || '#8b8374',
          themeAccentD3: generalColor?.theme?.theme_accent_d3 || '#5c584e',
          themeAccentD4: generalColor?.theme?.theme_accent_d4 || '#2e2c27',
          themeAccentD5: generalColor?.theme?.theme_accent_d5 || '#000000',

          // Theme Accent Shades (Lighter variants)
          themeAccentL1: generalColor?.theme?.theme_accent_l1 || '#ece2ce',
          themeAccentL2: generalColor?.theme?.theme_accent_l2 || '#f1e9da',
          themeAccentL3: generalColor?.theme?.theme_accent_l3 || '#f5f1e7',
          themeAccentL4: generalColor?.theme?.theme_accent_l4 || '#f9f6f0',
          themeAccentL5: generalColor?.theme?.theme_accent_l5 || '#ffffff',

          // Text Colors
          textHeading: generalColor?.text?.text_heading || '#26201a',
          textBody: generalColor?.text?.text_body || '#3c3131',
          textLabel: generalColor?.text?.text_label || '#7d7676',
          textSecondary: generalColor?.text?.text_secondary || '#9c9c9c',
          successText: advanceColor?.user_alerts?.success_text || '#1c958f',
          errorText: advanceColor?.user_alerts?.error_text || '#b24141',
          informationText: advanceColor?.user_alerts?.info_text || '#d28f51',

          // Button Colors
          buttonPrimary: generalColor?.button?.button_primary || '#4e3f09',
          buttonPrimaryL1: generalColor?.button?.button_primary_l1 || '#71653a',
          buttonPrimaryL3: generalColor?.button?.button_primary_l3 || '#b8b29d',
          buttonSecondary: generalColor?.button?.button_secondary || '#ffffff',
          buttonLink: generalColor?.button?.button_link || '#b1655b',
          buttonLinkL1: generalColor?.button?.button_link_l1 || '#c1847c',
          buttonLinkL2: generalColor?.button?.button_link_l2 || '#d0a39d',

          // Sale/Discount Colors
          saleBadgeBackground:
            generalColor?.sale_discount?.sale_badge_background || '#ffffff',
          saleBadgeText:
            generalColor?.sale_discount?.sale_badge_text || '#1c958f',
          saleDiscountText:
            generalColor?.sale_discount?.sale_discount_text || '#1c958f',
          saleTimer: generalColor?.sale_discount?.sale_timer || '#116e1c',

          // Header/Footer Colors
          headerNav: generalColor?.header?.header_nav || '#261a1a',
          headerIcon: generalColor?.header?.header_icon || '#261a1a',
          footerHeadingText:
            generalColor?.footer?.footer_heading_text || '#d9d9d9',
          footerBodyText: generalColor?.footer?.footer_body_text || '#ffffff',
          footerIcon: generalColor?.footer?.footer_icon || '#ffffff',

          // UI Element Colors
          dividerStokes:
            advanceColor?.divider_stroke_highlight?.divider_strokes ||
            '#d4d1d1',
          highlightColor: advanceColor?.highlight?.highlight_color || '#a7a7f8',

          // System Default Colors
          white: '#ffffff',
          dustyGray: '#979797',
          gray: '#cccccc',
          mako: '#41434c',
          mako2: '#4242ad',
          black: '#000000',
          iron: '#e4e5e6',
          lightGray: '#eeeeee',
        },

        // Typography configuration
        typography: {
          fontFamily: {
            regular: 'System',
            medium: 'System',
            bold: 'System',
          },
          fontSize: {
            xs: fontScale(10),
            sm: fontScale(12),
            base: fontScale(14),
            md: fontScale(16),
            lg: fontScale(18),
            xl: fontScale(20),
            xxl: fontScale(24),
            heading: fontScale(32),
          },
          lineHeight: {
            xs: lineHeightScale(10, 1.4),
            sm: lineHeightScale(12, 1.33),
            base: lineHeightScale(14, 1.43),
            md: lineHeightScale(16, 1.375),
            lg: lineHeightScale(18, 1.33),
            xl: lineHeightScale(20, 1.4),
            xxl: lineHeightScale(24, 1.33),
            heading: lineHeightScale(32, 1.25),
          },
          fontWeight: {
            regular: 400,
            medium: 500,
            bold: 700,
          },
          letterSpacing: {
            xs: moderateScale(0.2, 0.5),
            sm: moderateScale(0.3, 0.5),
            base: moderateScale(0.4, 0.5),
            md: moderateScale(0.5, 0.5),
            lg: moderateScale(0.6, 0.5),
            xl: moderateScale(0.8, 0.5),
            xxl: moderateScale(1.0, 0.5),
            heading: moderateScale(1.2, 0.5),
          },
        },

        // Spacing configuration
        spacing: {
          none: 0,
          xs: normalScale(4),
          sm: normalScale(8),
          md: normalScale(12),
          base: normalScale(16),
          lg: normalScale(20),
          xl: normalScale(24),
          xxl: normalScale(32),
          xxxl: normalScale(40),
        },

        // Border radius configuration
        radius: {
          button: colors?.button_border_radius
            ? normalScale(parseInt(colors.button_border_radius, 10))
            : normalScale(4),
          badge: colors?.badge_border_radius
            ? normalScale(parseInt(colors.badge_border_radius, 10))
            : normalScale(4),
          image: colors?.image_border_radius
            ? normalScale(parseInt(colors.image_border_radius, 10))
            : normalScale(4),
        },

        // Layout configuration
        layout: {
          productImgAspectRatio:
            generalColor?.shape?.product_img_aspect_ratio || 0.8,
        },
      };

      Logger.info('Theme mapping completed successfully', {
        colorKeysCount: Object.keys(mappedTheme.color).length,
        hasTypography: !!mappedTheme.typography,
        hasSpacing: !!mappedTheme.spacing,
        hasRadius: !!mappedTheme.radius,
        hasLayout: !!mappedTheme.layout,
      });

      return mappedTheme as CustomTheme;
    },
    [],
  );

  /**
   * Creates the complete theme object from theme configuration
   *
   * @param currentThemeConfig - The current theme configuration from store
   * @returns Complete CustomTheme object
   */
  const getThemeObject = useCallback(
    (currentThemeConfig: ThemeDetail): CustomTheme => {
      Logger.info('Processing theme configuration', {
        hasConfig: !!currentThemeConfig,
        configName: currentThemeConfig?.config?.current,
        hasFont: !!currentThemeConfig?.font,
      });

      const colors = getGlobalConfig(currentThemeConfig);

      const themeObject = createThemeMapping(colors, currentThemeConfig?.font);

      Logger.debug('Theme object created', {
        hasColors: !!themeObject.color,
        colorCount: Object.keys(themeObject.color || {}).length,
        hasTypography: !!themeObject.typography,
      });

      return themeObject;
    },
    [getGlobalConfig, createThemeMapping],
  );

  /**
   * Updates the theme state with the latest theme configuration
   */
  const updateTheme = useCallback(() => {
    Logger.info('Updating theme state', {
      hasThemeConfig: !!themeConfig,
      themeConfigName: themeConfig?.config?.current,
    });

    try {
      const themeObject = getThemeObject(themeConfig);
      setTheme(prev => {
        const newTheme = {
          ...prev,
          ...themeObject,
        };

        Logger.debug('Theme state updated', {
          previousThemeKeys: Object.keys(prev),
          newThemeKeys: Object.keys(newTheme),
          hasColorChanges:
            JSON.stringify(prev.color) !== JSON.stringify(newTheme.color),
        });

        return newTheme;
      });
      setLoading(false);
    } catch (error) {
      Logger.error('Failed to update theme state', {
        error: error instanceof Error ? error.message : String(error),
        themeConfig: themeConfig,
      });
    }
  }, [getThemeObject, themeConfig]);

  // Update theme whenever the theme config changes
  useEffect(() => {
    Logger.debug('Theme config changed, updating theme', {
      hasThemeConfig: !!themeConfig,
      configName: themeConfig?.config?.current,
    });

    updateTheme();
  }, [updateTheme, themeConfig]);

  // Memoize the context value to prevent unnecessary re-renders
  const themeContextValue = useMemo(() => {
    Logger.debug('Memoizing theme context value', {
      themeKeys: Object.keys(theme),
      hasColors: !!theme.color,
      hasTypography: !!theme.typography,
    });
    return theme;
  }, [theme]);

  if (loading) {
    return null;
  }

  return (
    <ThemeContext.Provider value={themeContextValue}>
      {children}
    </ThemeContext.Provider>
  );
};
