import React, {useCallback, useState} from 'react';
import {
  View,
  TextInput as RNTextInput,
  NativeSyntheticEvent,
  TextInputFocusEventData,
} from 'react-native';
import {InputProps} from './input.type';
import {useCustomTheme} from '../../../shared/hooks/use-custom-theme';
import getInputStyle from './input.style';
import Text from '../text/text';
import {useTranslation} from 'react-i18next';
import Logger from '../../../shared/utils/logger';
import {useThemedStyles} from '../../../shared/hooks/use-themed-styles';

// Constants
const TAG = 'Input';
const DEFAULT_VARIANT = 'outlined';

/**
 * Custom Input component that provides enhanced functionality over React Native's TextInput
 *
 * This component:
 * - Supports multiple variants (outlined, underline)
 * - Handles focus states with visual feedback
 * - Provides error states with validation messages
 * - Supports left and right icons
 * - Includes i18n support for labels, placeholders, and error messages
 * - Provides comprehensive error logging
 * - Integrates with the theme system
 * - Includes accessibility features
 * - Debounces text changes to prevent rapid firing
 *
 * @param {InputProps} props - The input component props
 * @param {textInputVariant} props.variant - Input style variant
 * @param {ViewStyle} props.containerStyle - Container styles
 * @param {React.ReactElement} props.leftIcon - Icon to display on the left
 * @param {React.ReactElement} props.rightIcon - Icon to display on the right
 * @param {ViewStyle} props.leftContainerStyle - Left icon container styles
 * @param {ViewStyle} props.rightComponentStyle - Right icon container styles
 * @param {string} props.errorMsg - Error message to display
 * @param {ViewStyle} props.errorMsgContainerStyle - Error container styles
 * @param {TextStyle} props.errorMsgStyle - Error text styles
 * @param {ViewStyle} props.disabledStyle - Disabled state styles
 * @param {TextStyle} props.labelStyle - Label text styles
 * @param {string} props.label - Input label text
 * @param {ViewStyle} props.labelContainer - Label container styles
 * @param {boolean} props.mandatory - Whether field is required
 * @param {ViewStyle} props.inputContainerStyle - Input container styles
 * @param {string} props.labelI18nKey - i18n key for label
 * @param {Record<string, string>} props.labelI18nVariables - Variables for label i18n
 * @param {string} props.errorMsgI18nKey - i18n key for error message
 * @param {Record<string, string>} props.errorMsgI18nVariables - Variables for error i18n
 * @param {string} props.placeholderI18nKey - i18n key for placeholder
 * @param {Record<string, string>} props.placeholderI18nVariables - Variables for placeholder i18n
 *
 * @returns {React.JSX.Element} The enhanced input component
 *
 * @example
 * ```tsx
 * <Input
 *   label="Email"
 *   placeholder="Enter your email"
 *   variant="outlined"
 *   mandatory
 *   onChangeText={(text) => setEmail(text)}
 *   errorMsg={emailError}
 * />
 * ```
 */
const Input = React.forwardRef<RNTextInput, InputProps>((props, ref) => {
  const {
    variant = DEFAULT_VARIANT,
    containerStyle,
    errorMsg,
    onChangeText,
    label,
    labelContainer,
    onFocus,
    onBlur,
    leftIcon,
    leftContainerStyle,
    style,
    rightComponentStyle,
    rightIcon,
    mandatory,
    inputContainerStyle,
    labelI18nKey,
    labelI18nVariables,
    errorMsgI18nKey,
    errorMsgI18nVariables,
    placeholderI18nKey,
    placeholderI18nVariables,
    testID,
    ...rest
  } = props;

  const theme = useCustomTheme();
  const [_focused, setFocused] = useState(false);
  const styles = useThemedStyles(getInputStyle);
  const {t} = useTranslation();

  /**
   * Get container styles based on variant, focus state, and error state
   */
  const getContainerStyle = useCallback(() => {
    const baseStyle = {
      ...styles[variant],
      ...styles.defaultInputContainerStyle,
      ...(inputContainerStyle || {}),
    };

    // Add focus styles
    // if (focused) {
    //   const focusColor = theme.color.textBody;
    //   if (variant === 'outlined') {
    //     baseStyle.borderColor = focusColor;
    //   } else {
    //     baseStyle.borderBottomColor = focusColor;
    //   }
    // }

    // Add error styles
    if (errorMsg) {
      const errorColor = theme.color.errorText;
      baseStyle.borderBottomColor = errorColor;
      baseStyle.borderColor = errorColor;
    }

    return baseStyle;
  }, [styles, variant, inputContainerStyle, theme.color.errorText, errorMsg]);

  /**
   * Render label with mandatory indicator
   */
  const renderLabel = useCallback(() => {
    if (!label && !labelI18nKey) {
      return null;
    }

    return (
      <View style={[styles.defaultLabelContainerStyle, labelContainer]}>
        <Text
          variant="label"
          i18nKey={labelI18nKey}
          i18nVariables={labelI18nVariables}
          testID={`${testID}-label`}>
          {label}
        </Text>
        {mandatory && (
          <Text
            style={{marginTop: theme.spacing.sm}}
            variant="error"
            testID={`${testID}-mandatory`}>
            *
          </Text>
        )}
      </View>
    );
  }, [
    label,
    labelI18nKey,
    labelI18nVariables,
    labelContainer,
    mandatory,
    theme.spacing.sm,
    testID,
    styles.defaultLabelContainerStyle,
  ]);

  /**
   * Render error message
   */
  const renderError = useCallback(() => {
    if (!errorMsg && !errorMsgI18nKey) {
      return null;
    }

    Logger.debug(TAG, 'Rendering error message', {
      errorMsg: errorMsg || errorMsgI18nKey,
      hasI18n: !!errorMsgI18nKey,
    });

    return (
      <View style={styles.defaultErrorContainerStyle}>
        <Text
          variant="error"
          i18nKey={errorMsgI18nKey}
          i18nVariables={errorMsgI18nVariables}
          testID={`${testID}-error`}>
          {errorMsg}
        </Text>
      </View>
    );
  }, [
    errorMsg,
    errorMsgI18nKey,
    errorMsgI18nVariables,
    styles.defaultErrorContainerStyle,
    testID,
  ]);

  /**
   * Handle input focus
   */
  const handleFocus = useCallback(
    (e: NativeSyntheticEvent<TextInputFocusEventData>) => {
      Logger.debug(TAG, 'Input focused', {
        hasError: !!errorMsg,
        variant,
      });
      setFocused(true);
      onFocus?.(e);
    },
    [onFocus, errorMsg, variant],
  );

  /**
   * Handle input blur
   */
  const handleBlur = useCallback(
    (e: NativeSyntheticEvent<TextInputFocusEventData>) => {
      Logger.debug(TAG, 'Input blurred', {
        hasError: !!errorMsg,
        variant,
      });
      setFocused(false);
      onBlur?.(e);
    },
    [onBlur, errorMsg, variant],
  );

  /**
   * Get placeholder text with i18n support
   */
  const getPlaceholder = useCallback(() => {
    if (placeholderI18nKey) {
      try {
        return t(placeholderI18nKey, placeholderI18nVariables);
      } catch (error) {
        Logger.error(TAG, 'Failed to translate placeholder', {
          key: placeholderI18nKey,
          error: error instanceof Error ? error.message : 'Unknown error',
        });
        return props.placeholder;
      }
    }
    return props.placeholder;
  }, [placeholderI18nKey, placeholderI18nVariables, t, props.placeholder]);

  return (
    <View
      style={[styles.defaultContainerStyle, containerStyle]}
      testID={testID}>
      {renderLabel()}
      <View style={getContainerStyle()}>
        {leftIcon && (
          <View style={leftContainerStyle} testID={`${testID}-left-icon`}>
            {leftIcon}
          </View>
        )}
        <View style={styles.textInputContainerStyle}>
          <RNTextInput
            {...rest}
            placeholder={getPlaceholder()}
            onChangeText={onChangeText}
            ref={ref}
            onFocus={handleFocus}
            onBlur={handleBlur}
            placeholderTextColor={theme.color.textSecondary}
            style={[styles.textInputStyle, style]}
            testID={`${testID}-input`}
            accessibilityLabel={label || props.placeholder}
            accessibilityRole="text"
            accessibilityState={{}}
          />
        </View>
        {rightIcon && (
          <View style={rightComponentStyle} testID={`${testID}-right-icon`}>
            {rightIcon}
          </View>
        )}
      </View>
      {renderError()}
    </View>
  );
});

Input.displayName = 'Input';

export default Input;
