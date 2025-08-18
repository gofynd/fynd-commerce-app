import {StyleProp, ViewStyle} from 'react-native';
import {svgTitleComponentsMappings} from '../../../assets/icons';
import {SvgProps} from 'react-native-svg';

export interface SvgWrapperProps extends SvgProps {
  svgSrc: keyof typeof svgTitleComponentsMappings;
  children?: React.ReactNode;
  style?: StyleProp<ViewStyle>;
}
