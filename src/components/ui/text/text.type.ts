import {StyleProp, TextStyle, TextProps as RNTextProps} from 'react-native';
import {
  FontSize,
  FontWeight,
  LineHeight,
  LetterSpacing,
} from '../../../app/types/theme.type';

export interface TextProps extends RNTextProps {
  style?: StyleProp<TextStyle>;
  color?:
    | 'textBody'
    | 'textHeading'
    | 'textLabel'
    | 'textSecondary'
    | 'errorText'
    | 'successText'
    | 'saleBadgeText'
    | 'footerBodyText'
    | 'informationText'
    | 'saleDiscountText'
    | 'footerHeadingText';
  size?: keyof FontSize;
  fontWeight?: keyof FontWeight;
  lineHeight?: keyof LineHeight;
  letterSpacing?: keyof LetterSpacing;
  children?: React.ReactNode;
  variant?:
    | 'body'
    | 'heading'
    | 'label'
    | 'secondary'
    | 'error'
    | 'success'
    | 'saleBadge'
    | 'footerBody'
    | 'information'
    | 'saleDiscount'
    | 'footerHeading';
  /** i18n translation key - if provided, children will be ignored */
  i18nKey?: string;
  /** Variables for i18n interpolation */
  i18nVariables?: Record<string, any>;
  testID?: string;
}
