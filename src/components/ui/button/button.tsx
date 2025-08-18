import React, {useCallback, useMemo} from 'react';
import {
  ActivityIndicator,
  Pressable,
  StyleProp,
  TextStyle,
  View,
  ViewStyle,
} from 'react-native';
import {useCustomTheme} from '../../../shared/hooks/use-custom-theme';
import {ButtonProps} from './button.type';
import {debounce} from '../../../shared/utils/helper';
import Text from '../text/text';
import {getButtonStyles} from './button.style';
import Logger from '../../../shared/utils/logger';
import {useThemedStyles} from '../../../shared/hooks/use-themed-styles';

// Constants
const TAG = 'Button';
const DEBOUNCE_DELAY = 300;
const BUTTON_SIZES = {
  HALF: 'half',
  FULL: 'full',
} as const;
const ICON_POSITIONS = {
  LEFT: 'left',
  RIGHT: 'right',
} as const;
const BUTTON_VARIANTS = {
  PRIMARY: 'primary',
  SECONDARY: 'secondary',
  TERTIARY: 'tertiary',
} as const;

/**
 * Custom Button component that provides consistent styling and behavior
 *
 * This component:
 * - Supports multiple variants (primary, secondary, tertiary)
 * - Handles loading states with activity indicator
 * - Supports icons with left/right positioning
 * - Provides disabled state styling
 * - Integrates with the theme system
 * - Includes accessibility features
 * - Debounces press events to prevent rapid firing
 *
 * @param {ButtonProps} props - The button component props
 * @param {React.ReactNode} props.title - Button text content
 * @param {() => void} props.onPress - Press event handler
 * @param {StyleProp<ViewStyle>} props.style - Additional button styles
 * @param {StyleProp<TextStyle>} props.textStyle - Additional text styles
 * @param {TextProps} props.textProps - Props to pass to Text component
 * @param {string} props.textVariant - Text variant for styling
 * @param {boolean} props.disabled - Whether button is disabled
 * @param {boolean} props.loading - Whether button shows loading state
 * @param {React.ReactNode} props.icon - Icon component to display
 * @param {'left' | 'right'} props.iconPosition - Icon position
 * @param {StyleProp<ViewStyle>} props.iconStyle - Icon container styles
 * @param {StyleProp<ViewStyle>} props.disabledStyle - Styles for disabled state
 * @param {string} props.color - Custom background color
 * @param {StyleProp<ViewStyle>} props.textContainerStyle - Text container styles
 * @param {'primary' | 'secondary' | 'tertiary'} props.variant - Button variant
 * @param {'half' | 'full'} props.size - Button size
 *
 * @returns {React.JSX.Element} The styled button component
 *
 * @example
 * ```tsx
 * <Button
 *   title="Submit"
 *   onPress={handleSubmit}
 *   variant="primary"
 *   size="full"
 * />
 *
 * <Button
 *   title="Save"
 *   onPress={handleSave}
 *   loading={isSaving}
 *   icon={<SaveIcon />}
 *   iconPosition="left"
 * />
 * ```
 */
const Button = ({
  title,
  onPress,
  style,
  textStyle,
  textProps,
  textVariant,
  disabled,
  loading,
  icon,
  iconPosition,
  iconStyle,
  disabledStyle,
  color,
  textContainerStyle,
  variant,
  size,
  i18nKey,
  i18nVariables,
  ...props
}: ButtonProps): React.JSX.Element => {
  // Validation

  const theme = useCustomTheme();
  const styles = useThemedStyles(getButtonStyles);

  /**
   * Get button variant styles based on state
   */
  const getVariants = useCallback((): ViewStyle => {
    if (disabled) {
      const disabledVariant = variant
        ? `${variant}_disabled`
        : `${BUTTON_VARIANTS.PRIMARY}_disabled`;
      // Ensure the style exists and is a valid object
      return (styles[disabledVariant as keyof typeof styles] ??
        {}) as ViewStyle;
    }
    const selectedVariant = variant || BUTTON_VARIANTS.PRIMARY;
    return (styles[selectedVariant as keyof typeof styles] ?? {}) as ViewStyle;
  }, [disabled, variant, styles]);

  /**
   * Get button size styles
   */
  const getSize = useCallback(() => {
    const selectedSize = size || BUTTON_SIZES.FULL;
    return selectedSize === BUTTON_SIZES.HALF ? styles.half : styles.full;
  }, [size, styles]);

  /**
   * Render icon component with styling
   */
  const getIcon = useCallback(
    (position: string): React.ReactNode => {
      if (!icon) {
        return null;
      }
      return (
        <View style={[styles.iconContainer as ViewStyle, iconStyle]}>
          {position === iconPosition ? icon : null}
        </View>
      );
    },
    [icon, iconPosition, iconStyle, styles.iconContainer],
  );

  /**
   * Render text content or loading indicator
   */
  const getText = useCallback((): React.ReactNode => {
    if (loading) {
      return (
        <ActivityIndicator
          size="small"
          color={
            theme.color[textProps?.color as keyof typeof theme.color] ||
            theme.color.white
          }
        />
      );
    }

    // Ensure variant is a valid key, fallback to 'primary' if undefined or invalid
    const validVariants = ['primary', 'secondary', 'tertiary'];
    const selectedVariant = validVariants.includes(variant as string)
      ? variant
      : 'primary';
    const textDefaultStyle =
      disabled && selectedVariant === 'tertiary'
        ? styles.text_tertiary_disabled
        : styles[`text_${selectedVariant}` as keyof typeof styles];

    return (
      <View style={[styles.textContainer as ViewStyle, textContainerStyle]}>
        <Text
          variant={textVariant}
          style={[textDefaultStyle as TextStyle, textStyle]}
          i18nKey={i18nKey}
          fontWeight="bold"
          i18nVariables={i18nVariables}
          {...(textProps || {})}
          testID={textProps?.testID}>
          {i18nKey ? undefined : title}
        </Text>
      </View>
    );
  }, [
    disabled,
    i18nKey,
    i18nVariables,
    loading,
    styles,
    textContainerStyle,
    textProps,
    textStyle,
    textVariant,
    theme,
    title,
    variant,
  ]);

  /**
   * Handle button press with debouncing
   */
  const handlePress = useCallback(() => {
    if (disabled || loading) {
      Logger.debug(TAG, 'Button press ignored', {disabled, loading});
      return;
    }

    Logger.debug(TAG, 'Button pressed', title);
    onPress?.();
  }, [disabled, loading, title, onPress]);

  // Memoize button styles to prevent unnecessary re-renders
  const buttonStyle = useCallback(
    ({pressed}: {pressed: boolean}): StyleProp<ViewStyle> => [
      styles.buttonContainer as ViewStyle,
      getSize(),
      getVariants(),
      color ? {backgroundColor: color} : {},
      style as ViewStyle,
      disabled ? disabledStyle : {},
      {opacity: pressed ? 0.5 : 1.0},
    ],
    [
      getVariants,
      getSize,
      styles.buttonContainer,
      color,
      style,
      disabled,
      disabledStyle,
    ],
  );

  // Memoize debounced press handler
  const debouncedPress = useMemo(
    () => debounce(handlePress, DEBOUNCE_DELAY),
    [handlePress],
  );

  return (
    <Pressable
      {...props}
      onPress={debouncedPress}
      disabled={disabled || loading}
      accessibilityRole="button"
      accessibilityLabel={title?.toString()}
      accessibilityState={{disabled, busy: loading}}
      style={buttonStyle}>
      {getIcon(ICON_POSITIONS.LEFT)}
      {getText()}
      {getIcon(ICON_POSITIONS.RIGHT)}
    </Pressable>
  );
};

export default Button;
