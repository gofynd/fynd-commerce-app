import React from 'react';
import {TextInputProps, TextStyle, ViewStyle} from 'react-native';
export {TextInput as TextInputType} from 'react-native';
export type textInputVariant = 'outlined' | 'underline';

export interface InputProps extends TextInputProps {
  variant?: textInputVariant;
  containerStyle?: ViewStyle;
  leftIcon?: React.ReactElement;
  rightIcon?: React.ReactElement;
  leftContainerStyle?: ViewStyle;
  rightComponentStyle?: ViewStyle;
  errorMsg?: string;
  errorMsgContainerStyle?: ViewStyle;
  errorMsgStyle?: TextStyle;
  disabledStyle?: ViewStyle;
  labelStyle?: TextStyle;
  label?: string;
  labelContainer?: ViewStyle;
  mandatory?: boolean;
  inputContainerStyle?: ViewStyle;
  labelI18nKey?: string;
  labelI18nVariables?: Record<string, string>;
  errorMsgI18nKey?: string;
  errorMsgI18nVariables?: Record<string, string>;
  placeholderI18nKey?: string;
  placeholderI18nVariables?: Record<string, string>;
  testID?: string;
}
