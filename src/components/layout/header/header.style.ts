import {Dimensions, StyleSheet} from 'react-native';
import {CustomTheme} from '../../../app/types/theme.type';

export const getHeaderStyles = (theme: CustomTheme) => {
  return StyleSheet.create({
    leftIconDefaultStyle: {
      height: '100%',
      width: '20%',
      justifyContent: 'center',
    },
    profilePicStyle: {
      height: 65,
      width: 70,
      alignSelf: 'center',
    },
    menuStyle: {alignSelf: 'center'},
    rightIconDefaultStyle: {
      // alignSelf: 'flex-end',
      // justifyContent: 'flex-end',
      marginHorizontal: 0,
    },

    searchInputContainerStyle: {
      height: '100%',
      backgroundColor: theme.color.headerBackground,
      padding: 0,
    },
    searchInputStyle: {
      height: '100%',
      width: '100%',
    },
    defaultCenterContainerStyle: {
      flexDirection: 'row',
      justifyContent: 'center',
      paddingLeft: theme.spacing.xs,
      flex: 1,
    },

    titleContainerStyle: {
      width: '100%',
      alignSelf: 'center',
      justifyContent: 'center',
    },
    headerContainer: {
      maxHeight: Dimensions.get('screen').height * 0.08,
      backgroundColor: theme.color.headerBackground,
      elevation: 10,
      shadowColor: '#000',
      shadowOffset: {
        width: 0,
        height: 2,
      },
      shadowOpacity: 0.25,
      shadowRadius: 3.84,
      width: '100%',
      padding: theme.spacing.sm,

      flex: 1,
      flexDirection: 'row',
    },
    noInternetContainer: {
      width: '100%',
      backgroundColor: theme.color.errorBackground,
      justifyContent: 'center',
      padding: theme.spacing.sm,
      alignItems: 'center',
    },
    menuTrigger: {
      // marginHorizontal: theme.spacing.sm,
      // height: '100%',
      // justifyContent: 'center',
      // alignItems: 'center',
      // marginTop: spacing(0),
    },
    rightWrapperContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'flex-end',
      width: '15%',
      // width: 100,
      // height: 100,

      // borderWidth: 1,
    },
    leftWrapperContainer: {
      flexDirection: 'row',
      height: '100%',
      width: '15%',
      alignItems: 'center',
      justifyContent: 'flex-start',
    },
    centerWrapper: {
      alignItems: 'center',
      flex: 1,
      flexDirection: 'column',
      justifyContent: 'center',
    },
    menuContainer: {
      height: '100%',
      justifyContent: 'center',
      alignItems: 'center',
      marginRight: theme.spacing.sm,
      marginTop: theme.spacing.xs,
    },
    productDropdown: {width: 140, marginRight: theme.spacing.xs},
    dropdownText: {fontSize: 12},
    iconContainer: {
      flexDirection: 'row',
      alignItems: 'center',
    },
    icon: {height: 32, width: 32},
    imageContainer: {
      height: '100%',
      alignItems: 'center',
      justifyContent: 'center',
      width: '50%',
      overflow: 'hidden',
    },
  });
};
