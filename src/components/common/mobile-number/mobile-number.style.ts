import {StyleSheet} from 'react-native';
import {CustomTheme} from '../../../app/types/theme.type';

export const getMobileNumberStyles = (theme: CustomTheme) =>
  StyleSheet.create({
    inputRow: {
      flexDirection: 'row',
      alignItems: 'center',
      borderWidth: 1,
      borderColor: theme.color.dividerStokes,
      borderRadius: theme.radius.button,
      backgroundColor: 'transparent',
      height: 50,
    },
    container: {
      width: '100%',
      marginVertical: 8,
    },
    input: {
      backgroundColor: 'transparent',
      height: 50,
      flex: 1,
      width: '100%',
      fontSize: theme.typography.fontSize.md,
      color: theme.color.textBody,
      borderWidth: 0,
    },
    dialCode: {
      color: theme.color.textBody,
      fontSize: theme.typography.fontSize.md,
      height: 20,
      fontWeight: theme.typography.fontWeight.medium,
      marginRight: 4,
    },
    flagButton: {
      width: '25%',
      maxWidth: 100,
    },
    textContainer: {
      backgroundColor: 'transparent',
      height: 50,
      padding: 0,
      margin: 0,
      alignItems: 'center',
      borderTopLeftRadius: theme.radius.button,
      borderBottomLeftRadius: theme.radius.button,
      flex: 1,
      maxWidth: '75%',
    },
    countryPickerButton: {
      backgroundColor: 'transparent',
      borderRightWidth: 1,
      borderRightColor: theme.color.dividerStokes,
    },
    errorText: {
      fontSize: theme.typography.fontSize.sm,
      marginTop: 4,
    },
  });
