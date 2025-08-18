import {StyleSheet} from 'react-native';
import {CustomTheme} from '../../app/types/theme.type';

export const getForgotPasswordStyle = (theme: CustomTheme) =>
  StyleSheet.create({
    headerContainer: {
      flex: 0.2,
      alignItems: 'center',
      justifyContent: 'center',
    },
    textCenter: {textAlign: 'center'},
    button: {marginTop: theme.spacing.xl, width: '100%'},
    formContainer: {flex: 0.8, alignItems: 'center', padding: theme.spacing.lg},
    input: {marginTop: theme.spacing.md},
  });
