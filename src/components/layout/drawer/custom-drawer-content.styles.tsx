import {Dimensions, StyleSheet} from 'react-native';
import {CustomTheme} from '../../../app/types/theme.type';

export const getCustomDrawerContentStyles = (theme: CustomTheme) => {
  return StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: theme.color.bgColor,
    },

    // Header Styles
    header: {
      // backgroundColor: theme.color.headerBackground,
      // backgroundColor: 'red',
      flexDirection: 'row',
      justifyContent: 'space-between',
      // flexDirection: '',
      // alignItems: 'center',
      maxHeight: Dimensions.get('screen').height * 0.08,
      paddingHorizontal: theme.spacing.xl,
    },
    headerLogo: {
      maxWidth: '30%',
      alignItems: 'center',
    },
    headerContent: {
      flexDirection: 'row',
      alignItems: 'center',
    },
    profileSection: {
      flexDirection: 'row',
      alignItems: 'center',
      flex: 1,
    },
    avatar: {
      width: theme.spacing.xxl,
      height: theme.spacing.xxl,
      borderRadius: theme.spacing.xxl,
      backgroundColor: theme.color.white,
      alignItems: 'center',
      justifyContent: 'center',
      marginRight: theme.spacing.md,
    },
    avatarText: {
      fontSize: 20,
      fontWeight: '600',
      color: theme.color.headerIcon,
    },
    userInfo: {
      flex: 1,
    },
    userName: {
      fontSize: 18,
      fontWeight: '600',
      color: theme.color.white,
      marginBottom: theme.spacing.xs,
    },
    userEmail: {
      fontSize: 14,
      color: theme.color.white,
    },

    // Scroll View
    scrollView: {
      flex: 1,
    },
    navigationSection: {
      paddingVertical: theme.spacing.xl,
    },

    // Main Item Styles
    itemContainer: {
      marginBottom: theme.spacing.xs,
      maxWidth: '70%',
    },
    mainItem: {
      marginHorizontal: theme.spacing.md,
      borderRadius: theme.radius.button,
      backgroundColor: theme.color.bgColor,
      overflow: 'hidden',
    },
    mainItemExpanded: {
      backgroundColor: theme.color.bgColor,
    },
    itemContent: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      paddingVertical: theme.spacing.xs,
      paddingHorizontal: theme.spacing.xl,
    },
    itemLeft: {
      flexDirection: 'row',
      alignItems: 'center',
      flex: 1,
    },
    iconContainer: {
      width: theme.spacing.xl,
      height: theme.spacing.xl,
      borderRadius: theme.radius.button,
      alignItems: 'center',
      justifyContent: 'center',
      marginRight: theme.spacing.md,
      shadowColor: theme.color.black,
      shadowOffset: {width: 0, height: 1},
      shadowOpacity: 0.1,
      shadowRadius: 2,
      elevation: 2,
    },
    icon: {
      width: theme.spacing.xxl,
      height: theme.spacing.xxl,
    },
    itemText: {
      fontSize: 16,
      fontWeight: '500',
      flex: 1,
    },
    expandIcon: {
      padding: theme.spacing.xs,
      transform: [{rotate: '0deg'}],
    },
    expandIconRotated: {
      transform: [{rotate: '90deg'}],
    },
    expandIconText: {
      fontSize: 12,
    },

    // Sub Item Styles
    subItemsContainer: {
      backgroundColor: theme.color.bgColor,
      marginHorizontal: theme.spacing.md,
      marginTop: -theme.spacing.xs,
      borderBottomLeftRadius: theme.radius.button,
      borderBottomRightRadius: theme.radius.button,
      paddingBottom: theme.spacing.xs,
    },
    subItem: {
      marginHorizontal: theme.spacing.md,
      borderRadius: theme.radius.button,
      backgroundColor: theme.color.white,
      marginBottom: theme.spacing.xs,
      marginTop: theme.spacing.xs,
    },
    subItemContent: {
      flexDirection: 'row',
      alignItems: 'center',
      paddingVertical: theme.spacing.xs,
      paddingHorizontal: theme.spacing.xl,
    },
    subItemIndicator: {
      width: theme.spacing.xs,
      height: theme.spacing.xs,
      borderRadius: theme.radius.button,
      backgroundColor: theme.color.headerIcon,
      marginRight: theme.spacing.md,
    },
    subItemText: {
      fontSize: 14,
      color: theme.color.textBody,
      flex: 1,
    },

    // Nested Navigation Styles
    nestedItemContainer: {
      marginBottom: theme.spacing.xs,
      maxWidth: '100%',
    },
    nestedItem: {
      marginHorizontal: theme.spacing.sm,
      borderRadius: theme.radius.button,
      backgroundColor: theme.color.white,
      overflow: 'hidden',
    },
    nestedItemText: {
      fontSize: 14,
      fontWeight: '400',
      flex: 1,
      color: theme.color.textBody,
    },
    nestedSubItemsContainer: {
      backgroundColor: theme.color.white,
      marginHorizontal: theme.spacing.sm,
      marginTop: -theme.spacing.xs,
      borderBottomLeftRadius: theme.radius.button,
      borderBottomRightRadius: theme.radius.button,
      paddingBottom: theme.spacing.xs,
    },
    nestedSubItem: {
      marginHorizontal: theme.spacing.sm,
      borderRadius: theme.radius.button,
      backgroundColor: theme.color.bgColor,
      marginBottom: theme.spacing.xs,
      marginTop: theme.spacing.xs,
    },
    nestedSubItemText: {
      fontSize: 13,
      color: theme.color.textBody,
      flex: 1,
    },
    nestedSubItemIndicator: {
      width: theme.spacing.xs,
      height: theme.spacing.xs,
      borderRadius: theme.radius.button,
      backgroundColor: theme.color.headerIcon,
      marginRight: theme.spacing.md,
    },

    // Footer Styles
    footer: {
      borderTopWidth: 1,
      borderTopColor: theme.color.dividerStokes,
      paddingVertical: theme.spacing.xl,
      paddingHorizontal: theme.spacing.xl,
      backgroundColor: theme.color.footerBackground,
    },
    footerItem: {
      paddingVertical: theme.spacing.xs,
      paddingHorizontal: theme.spacing.xl,
      borderRadius: theme.radius.button,
      marginBottom: theme.spacing.xs,
    },
    footerText: {
      fontSize: 14,
      color: theme.color.footerBodyText,
      fontWeight: '500',
    },

    // Empty State
    emptyState: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      paddingHorizontal: theme.spacing.xl,
    },
    emptyText: {
      fontSize: 16,
      color: theme.color.footerBodyText,
      textAlign: 'center',
      lineHeight: theme.spacing.xl,
    },
    closeIcon: {alignItems: 'center', justifyContent: 'center'},
  });
};
