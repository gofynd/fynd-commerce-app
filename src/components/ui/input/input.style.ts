import {StyleSheet} from 'react-native';
import {CustomTheme} from '../../../app/types/theme.type';

/**
 * Generate input component styles based on the current theme
 *
 * @param {CustomTheme} theme - The current application theme
 * @returns {StyleSheet} Object containing all input component styles
 */
const getInputStyle = (theme: CustomTheme) => {
  return StyleSheet.create({
    /**
     * Outlined variant - full border around input
     */
    outlined: {
      borderWidth: 1,
      borderColor: theme.color.dividerStokes,
    },
    /**
     * Underline variant - bottom border only
     */
    underline: {
      borderBottomWidth: 1,
      borderBottomColor: theme.color.dividerStokes,
    },
    /**
     * Main container for the input component
     * Centers the input and provides consistent width
     */
    defaultContainerStyle: {
      alignItems: 'flex-start',
      width: '100%',
      alignSelf: 'center',
    },
    /**
     * Input container that holds the text input and icons
     * Provides consistent height, padding, and layout
     */
    defaultInputContainerStyle: {
      backgroundColor: theme.color.bgColor,
      height: 50,
      alignSelf: 'center',
      borderRadius: 8,
      paddingHorizontal: theme.spacing.sm,
      justifyContent: 'space-between',
      alignItems: 'center',
      flexDirection: 'row',
    },
    /**
     * Container for the label text
     * Handles layout for label and mandatory indicator
     */
    defaultLabelContainerStyle: {
      flexDirection: 'row',
      alignItems: 'flex-end',
    },
    /**
     * Container for error messages
     * Provides consistent error message positioning
     */
    defaultErrorContainerStyle: {
      alignItems: 'flex-start',
      width: '100%',
    },
    /**
     * Container for the text input itself
     * Provides flex layout for the input field
     */
    textInputContainerStyle: {
      flex: 1,
      justifyContent: 'center',
    },
    /**
     * Base styles for the text input
     */
    textInputStyle: {
      fontSize: 16,
      color: theme.color.textBody,
    },
  });
};

export default getInputStyle;
