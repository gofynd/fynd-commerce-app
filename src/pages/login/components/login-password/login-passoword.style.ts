import {StyleSheet} from 'react-native';
import {CustomTheme} from '../../../../app/types/theme.type';

export const getLoginPasswordStyle = (theme: CustomTheme) => {
  return StyleSheet.create({
    container: {
      width: '100%',
      alignItems: 'center',
      padding: theme.spacing.lg,
    },
    title: {
      fontWeight: 'bold',
      fontSize: 18,
      marginBottom: theme.spacing.md,
    },
    errorText: {
      color: theme.color.errorText,
      marginBottom: theme.spacing.sm,
    },
    input: {height: 66, marginTop: theme.spacing.xs},
    forgotPassword: {
      width: '50%',
      alignSelf: 'flex-end',
      marginTop: theme.spacing.xs,
    },
    button: {marginTop: theme.spacing.md, width: '100%'},
    marginBottom: {marginBottom: theme.spacing.lg},
    forgotPasswordTextContainer: {
      alignItems: 'flex-end',
      marginHorizontal: 0,
    },
  });
};
