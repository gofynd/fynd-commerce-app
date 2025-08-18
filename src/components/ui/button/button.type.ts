import {PressableProps, StyleProp, TextStyle, ViewStyle} from 'react-native';
import React from 'react';
import {TextProps} from '../Text/text.type';
export interface ButtonProps extends PressableProps {
  title: React.ReactNode;
  onPress?: () => void;
  style?: StyleProp<ViewStyle>;
  textStyle?: StyleProp<TextStyle>;
  textProps?: TextProps;
  textVariant?: TextProps['variant'];
  disabled?: boolean;
  loading?: boolean;
  icon?: React.ReactNode;
  iconPosition?: 'left' | 'right';
  iconStyle?: StyleProp<ViewStyle>;
  disabledStyle?: StyleProp<ViewStyle>;
  color?: string;
  textContainerStyle?: StyleProp<ViewStyle>;
  variant?: 'primary' | 'secondary' | 'tertiary';
  size?: 'half' | 'full';
  /** i18n translation key - if provided, children will be ignored */
  i18nKey?: string;
  /** Variables for i18n interpolation */
  i18nVariables?: Record<string, any>;
}
