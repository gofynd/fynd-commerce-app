import {StyleSheet} from 'react-native';
import {CustomTheme} from '../../../../app/types/theme.type';

export const getLoginOtpStyles = (theme: CustomTheme) => {
  return StyleSheet.create({
    container: {
      width: '100%',
      padding: theme.spacing.lg,
    },
    formContainer: {
      width: '100%',
      alignItems: 'center',
      flex: 1,
      justifyContent: 'center',
    },
    marginTop: {marginTop: theme.spacing.md, width: '100%'},
    otpHeader: {flexDirection: 'row', marginTop: theme.spacing.md},
    otpInput: {width: '100%'},
  });
};
