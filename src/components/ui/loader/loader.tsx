import React from 'react';
import {ActivityIndicator, View, StyleSheet} from 'react-native';
import Text from '../text/text';
import {LoaderProps} from './loader.type';
import {useCustomTheme} from '../../../shared/hooks/use-custom-theme';

/**
 * Loader (Spinner) Component
 *
 * Displays a loading spinner. Accepts size, color, style, loadingText, loading state, and testID props.
 *
 * @param {Object} props
 * @param {boolean} [props.loading=true] - Whether to show the loader
 * @param {'small' | 'large' | number} [props.size] - Size of the spinner
 * @param {string} [props.color] - Color of the spinner
 * @param {StyleProp<ViewStyle>} [props.style] - Container style
 * @param {string} [props.loadingText] - Optional loading text to display below the spinner
 * @param {TextStyle} [props.textStyle] - Optional style for the loading text
 * @param {string} [props.testID] - Test ID for testing
 */
const Loader = ({
  loading = true,
  size = 'large',
  color = '#007AFF',
  style,
  loadingText,
  textStyle,
  testID = 'loader',
}: LoaderProps) => {
  const theme = useCustomTheme();
  if (!loading) {
    return null;
  }

  return (
    <View
      style={[
        styles.container,
        StyleSheet.absoluteFill,
        {backgroundColor: theme.color.dialogBackground + '90'},
        style,
      ]}
      testID={testID}
      accessibilityRole="progressbar">
      <ActivityIndicator size={size} color={color} />
      {loadingText ? (
        <Text
          style={[textStyle]}
          variant="body"
          accessibilityRole="text"
          testID={`${testID}-text`}>
          {loadingText}
        </Text>
      ) : null}
    </View>
  );
};

export default Loader;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
