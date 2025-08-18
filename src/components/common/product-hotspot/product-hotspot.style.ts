import {StyleSheet} from 'react-native';
import {CustomTheme} from '../../../app/types/theme.type';
import {Dimensions} from 'react-native';

export const getProductHotspotStyles = (theme: CustomTheme) =>
  StyleSheet.create({
    // Popup menu container styles
    popupContainer: {
      justifyContent: 'center',
      flexDirection: 'row',
      minHeight: 100,
      width: Dimensions.get('window').width * 0.7,
    },
    imageContainer: {
      height: '100%',
      maxWidth: '30%',
      justifyContent: 'center',
    },
    tooltipWrapper: {
      position: 'absolute',
      top: '100%',
      left: '50%',
      transform: [{translateX: -0.5 * Dimensions.get('window').width * 0.01}],
      paddingTop: 10,
      width: 242,
      zIndex: 99,
    },
    tooltip: {
      backgroundColor: theme.color.white,
      shadowColor: '#00000014',
      shadowOffset: {width: 0, height: 6},
      shadowOpacity: 1,
      shadowRadius: 12,
      borderRadius: 8,
      overflow: 'hidden',
      flexDirection: 'row',
    },
    tooltipRight: {
      left: 0,
      transform: [],
    },
    tooltipLeft: {
      right: 0,
      left: undefined,
      transform: [],
    },
    tooltipMobRight: {
      left: 0,
      transform: [],
    },
    tooltipMobLeft: {
      right: 0,
      left: undefined,
      transform: [],
    },

    productImage: {
      width: 84,
      borderRadius: 8,
    },

    productMeta: {
      flex: 1,
      flexDirection: 'row',
      // alignItems: 'center',
      paddingHorizontal: 8,
    },
    productInfo: {
      flex: 1,
      flexDirection: 'column',
      gap: 4,
    },
    productBrand: {
      fontSize: 16,
      fontWeight: '700',
    },
    productName: {
      fontSize: 14,
    },
    productPrice: {
      fontSize: 14,
      color: '#111',
    },
    linkText: {
      textDecorationLine: 'underline',
    },
    iconRight: {
      transform: [{rotate: '-90deg'}],
    },
    arrowIcon: {
      alignSelf: 'center',
    },
  });
