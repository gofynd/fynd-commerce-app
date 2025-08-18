import {StyleSheet} from 'react-native';
import {CustomTheme} from '../../../../app/types/theme.type';

export const getTermPrivacyStyles = (theme: CustomTheme) =>
  StyleSheet.create({
    container: {
      width: '100%',
      marginTop: theme.spacing.xxl,
      paddingHorizontal: theme.spacing.lg,
      alignItems: 'center',
    },
    text: {
      fontSize: theme.typography.fontSize.sm,

      textAlign: 'center',
      flexWrap: 'wrap',
    },
    linkText: {
      fontSize: theme.typography.fontSize.sm,
      fontWeight: '500',
      color: theme.color.highlightColor,
    },
  });
