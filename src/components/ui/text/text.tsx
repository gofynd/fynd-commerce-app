import React from 'react';
import {Text as RNText, TextStyle} from 'react-native';
import {useTranslation} from 'react-i18next';
import {useCustomTheme} from '../../../shared/hooks/use-custom-theme';
import {TextProps} from './text.type';
import {getTextStyle} from './text.style';
import Logger from '../../../shared/utils/logger';
import {useThemedStyles} from '../../../shared/hooks/use-themed-styles';

// Constants
const TAG = 'Text';
const DEFAULT_FONT_SIZE = 16;
const DEFAULT_LINE_HEIGHT_MULTIPLIER = 1.2;
const DEFAULT_LETTER_SPACING = 0.2;

/**
 * Custom Text component that provides themed typography with consistent styling
 *
 * This component:
 * - Applies theme-based typography styles
 * - Supports various text variants (body, heading, label, etc.)
 * - Handles color, size, weight, line height, and letter spacing customization
 * - Provides fallback values for missing theme properties
 * - Supports i18n translations with interpolation variables
 * - Logs styling decisions for debugging
 *
 * @param {TextProps} props - The text component props
 * @param {StyleProp<TextStyle>} props.style - Additional custom styles
 * @param {string} props.color - Theme color key for text color
 * @param {keyof FontSize} props.size - Theme font size key
 * @param {keyof FontWeight} props.fontWeight - Theme font weight key
 * @param {keyof LineHeight} props.lineHeight - Theme line height key
 * @param {keyof LetterSpacing} props.letterSpacing - Theme letter spacing key
 * @param {string} props.variant - Predefined text variant
 * @param {React.ReactNode} props.children - Text content (ignored if i18nKey is provided)
 * @param {string} props.i18nKey - i18n translation key
 * @param {Record<string, any>} props.i18nVariables - Variables for i18n interpolation
 *
 * @returns {React.JSX.Element} The styled text component
 *
 * @example
 * ```tsx
 * // Using children
 * <Text variant="heading" color="textHeading">
 *   Welcome to our app
 * </Text>
 *
 * // Using i18n
 * <Text i18nKey="common.welcome" i18nVariables={{name: "John"}}>
 *   Welcome John
 * </Text>
 *
 * // Using i18n with custom styling
 * <Text
 *   i18nKey="auth.login.login_to_shop"
 *   variant="heading"
 *   color="primaryColor"
 * />
 * ```
 */
const Text = ({
  style,
  i18nKey,
  i18nVariables,
  children,
  ...rest
}: TextProps): React.JSX.Element => {
  const theme = useCustomTheme();
  const {t} = useTranslation('translation');
  const styles = useThemedStyles(getTextStyle);

  // Destructure theme properties for easier access
  const {
    color: themeColor,
    typography: {
      fontSize: fontSizeTheme,
      fontWeight: fontWeightTheme,
      letterSpacing: letterSpacingTheme,
      lineHeight: lineHeightTheme,
    },
  } = theme;

  /**
   * Get the text content based on i18n or children
   */
  const getTextContent = (): React.ReactNode => {
    if (i18nKey) {
      try {
        const translatedText = t(i18nKey, i18nVariables);
        return translatedText;
      } catch (error) {
        Logger.error(TAG, 'Failed to translate i18n key', {
          key: i18nKey,
          error: error instanceof Error ? error.message : 'Unknown error',
        });
        // Fallback to children or empty string
        return children || '';
      }
    }

    return children;
  };

  /**
   * Generate dynamic styles based on props
   */
  const getDynamicStyle = (): TextStyle => {
    let styleObject: TextStyle = {};

    // Apply variant styles if specified
    if (rest.variant && styles[rest.variant]) {
      styleObject = {...styles[rest.variant]};
    }

    // Override with individual prop styles
    if (rest.color) {
      const colorValue = themeColor[rest.color] || themeColor.textBody;
      styleObject.color = colorValue;
    }

    if (rest.size) {
      const fontSize = fontSizeTheme[rest.size] || DEFAULT_FONT_SIZE;
      styleObject.fontSize = fontSize;
    }

    if (rest.fontWeight) {
      const fontWeight = fontWeightTheme[rest.fontWeight]?.toString() || '400';
      styleObject.fontWeight = fontWeight as TextStyle['fontWeight'];
    }

    if (rest.lineHeight) {
      const currentFontSize =
        fontSizeTheme[rest.size || 'base'] || DEFAULT_FONT_SIZE;
      const lineHeight =
        lineHeightTheme[rest.lineHeight] ||
        currentFontSize * DEFAULT_LINE_HEIGHT_MULTIPLIER;
      styleObject.lineHeight = lineHeight;
    }

    if (rest.letterSpacing) {
      const letterSpacing =
        letterSpacingTheme[
          rest.letterSpacing as keyof typeof letterSpacingTheme
        ] || DEFAULT_LETTER_SPACING;
      styleObject.letterSpacing = letterSpacing;
    }

    return styleObject;
  };

  // Combine base styles, dynamic styles, and custom styles
  const finalStyle = [styles.base, getDynamicStyle(), style];

  return (
    <RNText {...rest} style={[finalStyle]}>
      {getTextContent()}
    </RNText>
  );
};

export default Text;
