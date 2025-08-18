import {StyleSheet} from 'react-native';
import {CustomTheme} from '../../../app/types/theme.type';

export const getRegistrationStyles = (theme: CustomTheme) =>
  StyleSheet.create({
    container: {
      padding: theme.spacing.lg,
    },
    title: {
      fontSize: theme.typography.fontSize.heading,
      fontWeight: theme.typography.fontWeight.bold,
      textAlign: 'center',
      color: theme.color.textHeading,
      marginBottom: theme.spacing.md,
      lineHeight: theme.typography.lineHeight.heading,
    },
    inputGroup: {
      marginBottom: theme.spacing.md,
    },
    button: {marginTop: theme.spacing.md, width: '100%'},
    label: {
      marginBottom: theme.spacing.xs,
      fontSize: theme.typography.fontSize.sm,
      color: theme.color.textLabel,
    },
    input: {
      height: 48,
    },
    errorText: {
      marginBottom: theme.spacing.xs,
      color: theme.color.errorText,
      fontSize: theme.typography.fontSize.sm,
    },
    passwordWrapper: {
      position: 'relative',
    },
    toggleIcon: {
      position: 'absolute',
      right: theme.spacing.md,
      top: theme.spacing.md,
    },
    errorBox: {
      backgroundColor: theme.color.errorBackground,
      borderWidth: 1,
      borderColor: theme.color.errorText,
      padding: theme.spacing.md,
      marginBottom: theme.spacing.md,
    },
    genderContainer: {
      flexDirection: 'row',
      gap: theme.spacing.lg,
      marginBottom: theme.spacing.md,
    },
    radioOption: {
      flexDirection: 'row',
      alignItems: 'center',
    },
    radioCircle: {
      height: 16,
      width: 16,
      borderRadius: 8,
      borderWidth: 1,
      borderColor: theme.color.black,
      marginRight: 8,
      justifyContent: 'center',
      alignItems: 'center',
    },
    radioDot: {
      height: 8,
      width: 8,
      borderRadius: 4,
      backgroundColor: '#333',
    },
  });
