import {StyleProp, TextStyle, ViewStyle} from 'react-native';

export interface LoaderProps {
  size?: 'small' | 'large' | number;
  color?: string;
  style?: StyleProp<ViewStyle>;
  loadingText?: string;
  textStyle?: TextStyle;
  testID?: string;
  loading?: boolean;
}
