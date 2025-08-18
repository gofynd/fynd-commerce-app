import {StyleSheet} from 'react-native';
import {CustomTheme} from '../../../app/types/theme.type';

/**
 * Generate container component styles based on the current theme
 *
 * @param {CustomTheme} theme - The current application theme
 * @returns {StyleSheet} Object containing all container component styles
 */
const getContainerStyles = (theme: CustomTheme) =>
  StyleSheet.create({
    /**
     * Main flex container with theme background color
     * Used as the base container for all content
     */
    flex1: {
      flex: 1,
      backgroundColor: theme.color.bgColor,
    },

    /**
     * Main view style for content layout
     * Provides flex layout for child components
     */
    mainViewStyle: {
      flex: 1,
    },

    /**
     * ScrollView content container style
     * Ensures proper scrolling behavior with theme background
     */
    ScrollViewStyle: {
      flexGrow: 1,
      backgroundColor: theme.color.bgColor,
    },

    /**
     * Keyboard avoiding view style
     * Centers content when keyboard is shown
     */
    flexJustifyCenter: {
      flex: 1,
      justifyContent: 'center',
    },
  });

export default getContainerStyles;
