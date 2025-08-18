import {ViewStyle} from 'react-native';
import {InputProps} from '../../ui/input/input.type';
import {JSX} from 'react';

export type HeaderProps = {
  leftIconContainerStyle?: ViewStyle;
  style?: ViewStyle;
  onLeftIconClick?: () => void;
  leftIcon?: JSX.Element;
  rightIcon?: JSX.Element;
  onRightIconClick?: () => void;
  rightIconContainerStyle?: ViewStyle;
  searchProps?: InputProps;
  centerContainerStyle?: ViewStyle;
  onMenuPress?: () => void;
};
