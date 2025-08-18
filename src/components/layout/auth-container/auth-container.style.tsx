import {StyleSheet} from 'react-native';
import {CustomTheme} from '../../../app/types/theme.type';

export const authContainerStyles = (theme: CustomTheme) =>
  StyleSheet.create({
    wrapper: {
      flex: 1,
    },
    card: {
      flex: 1,
      width: '100%',
    },
    cardReverse: {
      flexDirection: 'row-reverse',
    },
    bannerWrapper: {
      flex: 1,
      borderRightWidth: 1,
      borderRightColor: theme.color.dividerStokes,
      justifyContent: 'center',
      alignItems: 'center',
      padding: 16,
    },
    bannerImg: {
      width: '100%',
      aspectRatio: 1,
    },
    content: {
      flex: 1,
      justifyContent: 'center',
    },
  });
