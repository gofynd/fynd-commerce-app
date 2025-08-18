import {useContext} from 'react';
import {ThemeContext} from '../providers/theme-provider';
import {CustomTheme} from '../../app/types/theme.type';
import Logger from '../utils/logger';

// Constants
const TAG = 'useCustomTheme';

/**
 * Custom hook to access the application's custom theme from context
 *
 * This hook provides access to the current theme configuration that contains
 * colors, typography, spacing, and other design tokens used throughout the app.
 *
 * @returns {CustomTheme} The current theme configuration object
 *
 * @throws {Error} Throws an error if used outside of ThemeProvider context
 *
 * @example
 * ```tsx
 * const theme = useCustomTheme();
 *
 * // Use theme properties in your component
 * <View style={{ backgroundColor: theme.color.primaryColor }}>
 *   <Text style={{ color: theme.color.textBody }}>Hello World</Text>
 * </View>
 * ```
 */
export function useCustomTheme(): CustomTheme {
  Logger.debug(TAG, 'Accessing theme context');

  try {
    const theme = useContext(ThemeContext);

    if (!theme) {
      const error = 'useCustomTheme must be used within a ThemeProvider';
      Logger.error(TAG, error);
      throw new Error(error);
    }

    // Validate that theme has required properties
    if (!theme.color || !theme.typography) {
      const error = 'Theme is missing required properties (color, typography)';
      Logger.error(TAG, error, {theme});
      throw new Error(error);
    }

    Logger.debug(TAG, 'Theme context accessed successfully', {
      hasColor: !!theme.color,
      colorKeys: Object.keys(theme.color),
      hasTypography: !!theme.typography,
      themeKeys: Object.keys(theme),
    });

    return theme;
  } catch (error) {
    Logger.error(TAG, 'Failed to access theme context', {error});
    throw error;
  }
}
