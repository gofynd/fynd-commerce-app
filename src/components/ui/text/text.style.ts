import {StyleSheet} from 'react-native';
import {CustomTheme} from '../../../app/types/theme.type';

export const getTextStyle = (theme: CustomTheme) => {
  return StyleSheet.create({
    base: {
      color: theme.color.textBody,
      fontSize: theme.typography.fontSize.base,
      fontWeight: theme.typography.fontWeight.regular,
      lineHeight: theme.typography.lineHeight.base,
      letterSpacing: theme.typography.letterSpacing.base,
    },
    body: {
      color: theme.color.textBody,
      fontSize: theme.typography.fontSize.base,
      fontWeight: theme.typography.fontWeight.regular,
      lineHeight: theme.typography.lineHeight.base,
      letterSpacing: theme.typography.letterSpacing.base,
    },
    heading: {
      color: theme.color.textHeading,
      fontSize: theme.typography.fontSize.heading,
      fontWeight: theme.typography.fontWeight.regular,
      lineHeight: theme.typography.lineHeight.heading,
      letterSpacing: theme.typography.letterSpacing.heading,
    },

    label: {
      color: theme.color.textLabel,
      fontSize: theme.typography.fontSize.base,
      fontWeight: theme.typography.fontWeight.regular,
      lineHeight: theme.typography.lineHeight.base,
      letterSpacing: theme.typography.letterSpacing.base,
    },
    secondary: {
      color: theme.color.textSecondary,
      fontSize: theme.typography.fontSize.base,
      fontWeight: theme.typography.fontWeight.regular,
      lineHeight: theme.typography.lineHeight.base,
      letterSpacing: theme.typography.letterSpacing.base,
    },
    error: {
      color: theme.color.errorText,
      fontSize: theme.typography.fontSize.base,
      fontWeight: theme.typography.fontWeight.regular,
      lineHeight: theme.typography.lineHeight.base,
      letterSpacing: theme.typography.letterSpacing.base,
    },
    success: {
      color: theme.color.successText,
      fontSize: theme.typography.fontSize.base,
      fontWeight: theme.typography.fontWeight.regular,
      lineHeight: theme.typography.lineHeight.base,
      letterSpacing: theme.typography.letterSpacing.base,
    },
    saleBadge: {
      color: theme.color.saleBadgeText,
      fontSize: theme.typography.fontSize.base,
      fontWeight: theme.typography.fontWeight.regular,
      lineHeight: theme.typography.lineHeight.base,
      letterSpacing: theme.typography.letterSpacing.base,
    },
    footerBody: {
      color: theme.color.footerBodyText,
      fontSize: theme.typography.fontSize.base,
      fontWeight: theme.typography.fontWeight.regular,
      lineHeight: theme.typography.lineHeight.base,
      letterSpacing: theme.typography.letterSpacing.base,
    },
    information: {
      color: theme.color.informationText,
      fontSize: theme.typography.fontSize.base,
      fontWeight: theme.typography.fontWeight.regular,
      lineHeight: theme.typography.lineHeight.base,
      letterSpacing: theme.typography.letterSpacing.base,
    },
    saleDiscount: {
      color: theme.color.saleDiscountText,
      fontSize: theme.typography.fontSize.base,
      fontWeight: theme.typography.fontWeight.regular,
      lineHeight: theme.typography.lineHeight.base,
      letterSpacing: theme.typography.letterSpacing.base,
    },
    footerHeading: {
      color: theme.color.footerHeadingText,
      fontSize: theme.typography.fontSize.base,
      fontWeight: theme.typography.fontWeight.regular,
      lineHeight: theme.typography.lineHeight.base,
      letterSpacing: theme.typography.letterSpacing.base,
    },
  });
};
