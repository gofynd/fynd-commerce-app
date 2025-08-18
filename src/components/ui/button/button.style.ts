import {CustomTheme} from '../../../app/types/theme.type';
import {Dimensions} from 'react-native';
const {width} = Dimensions.get('window');
export const getButtonStyles = (theme: CustomTheme) => {
  const {color, spacing, radius} = theme;
  return {
    buttonContainer: {
      alignItems: 'center',
      justifyContent: 'center',
      flexDirection: 'row',
      borderRadius: radius.button,
    },
    half: {
      width: width * 0.5,
      height: 40,
    },
    full: {
      width: width * 0.9,
      height: 50,
    },
    textContainer: {
      marginHorizontal: spacing.base,
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
    },

    primary: {
      backgroundColor: color.buttonPrimary,
    },
    secondary: {
      backgroundColor: color.bgColor,
      borderColor: color.dividerStokes,
      borderWidth: 1,
    },
    tertiary: {
      backgroundColor: 'transparent',
      height: 30,
    },
    primary_disabled: {
      backgroundColor: color.gray,
    },
    secondary_disabled: {
      backgroundColor: color.gray,
      borderColor: color.dividerStokes,
      borderWidth: 1,
    },
    tertiary_disabled: {
      backgroundColor: 'transparent',
      height: 30,
    },

    text_secondary: {
      color: color.textBody,
    },
    text_primary: {
      color: color.white,
    },
    text_tertiary: {
      color: color.textBody,
    },
    text_tertiary_disabled: {
      color: color.gray,
    },
    iconContainer: {
      margin: spacing.base,
      width: '8%',
    },
  };
};
