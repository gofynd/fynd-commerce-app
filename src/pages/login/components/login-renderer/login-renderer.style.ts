import {StyleSheet} from 'react-native';
import {CustomTheme} from '../../../../app/types/theme.type';

export const getLoginRendererStyles = (theme: CustomTheme) =>
  StyleSheet.create({
    container: {
      flex: 1,
    },
    header: {
      alignItems: 'center',
      marginBottom: theme.spacing.md,
      width: '100%',
    },
    logo: {
      width: 150,
      height: 150,
      marginVertical: theme.spacing.md,
    },
    title: {
      fontSize: theme.typography.fontSize.heading,
      fontWeight: '700',
      textAlign: 'center',
      color: theme.color.textHeading,
      marginTop: theme.spacing.md,
    },
    subTitle: {
      fontSize: theme.typography.fontSize.sm,
      fontWeight: '500',
      textAlign: 'center',
      color: theme.color.textBody,
      marginTop: theme.spacing.md,
    },
    buttonGroup: {
      flexDirection: 'column',
      width: '100%',
      marginTop: theme.spacing.md,
      gap: theme.spacing.md,
      alignItems: 'center',
    },
    button: {
      width: '95%',
    },
    formWrapper: {
      width: '100%',
    },
  });
