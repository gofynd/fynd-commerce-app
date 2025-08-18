import {StyleSheet} from 'react-native';
import {CustomTheme} from '../../../app/types/theme.type';

export const getBottomTabStyles = (theme: CustomTheme) => {
  return StyleSheet.create({
    container: {
      width: '100%',
      backgroundColor: theme.color.bgColor,
      height: 80,
      flexDirection: 'row',
      elevation: 8,
      shadowColor: '#000000',
      shadowOffset: {width: 0, height: -2},
      shadowOpacity: 0.1,
      shadowRadius: 8,
      borderTopLeftRadius: 20,
      borderTopRightRadius: 20,
      borderTopWidth: 1,
      borderTopColor: theme.color.dividerStokes,
    },
    tabItem: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      paddingVertical: 8,
      paddingHorizontal: 4,
    },
    activeTabItem: {
      backgroundColor: theme.color.accentColor,
    },
    iconContainer: {
      width: 24,
      height: 24,
      justifyContent: 'center',
      alignItems: 'center',
      marginBottom: 4,
    },
    icon: {
      width: 20,
      height: 20,
      opacity: 0.6,
    },
    activeIcon: {
      opacity: 1,
    },
    label: {
      fontSize: 11,
      fontWeight: '500',
      color: theme.color.textBody,
      textAlign: 'center',
    },
    activeLabel: {
      color: theme.color.primaryColor,
      fontWeight: '600',
    },
  });
};
