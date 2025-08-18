import {StyleSheet} from 'react-native';
import {CustomTheme} from '../../app/types/theme.type';

const getHeroImageStyles = (theme: CustomTheme) =>
  StyleSheet.create({
    container: {
      flex: 1,
    },
    bannerImage: {
      width: '100%',
    },

    overlayItems: {
      position: 'absolute',
      paddingHorizontal: theme.spacing.md,
      zIndex: 11,
    },
    button: {
      width: 120,
      height: 40,
      borderRadius: theme.radius.button,
      marginTop: theme.spacing.xxl,
    },
    overlay: {
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      opacity: 0.4,

      zIndex: 10,
    },
    overlayDark: {
      backgroundColor: theme.color.overlay,
    },
    overlayLight: {
      backgroundColor: theme.color.white,
    },
  });

export default getHeroImageStyles;
