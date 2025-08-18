import {StyleSheet} from 'react-native';
import {CustomTheme} from '../../../app/types/theme.type';

/**
 * Generate image component styles based on the current theme
 *
 * @param {CustomTheme} theme - The current application theme
 * @returns {StyleSheet} Object containing all image component styles
 */
export const getImageStyle = (theme: CustomTheme) =>
  StyleSheet.create({
    /**
     * Main container for the image component
     * Provides relative positioning and overflow control
     */
    container: {
      position: 'relative',
      overflow: 'hidden',
      width: '100%',
    },
    /**
     * Style for images that should fill their container
     * Used for both the main image and fill mode
     */
    fill: {
      width: '100%',
      height: '100%',
    },
    /**
     * Overlay style for covering the image
     * Uses theme background color by default
     */
    overlay: {
      ...StyleSheet.absoluteFillObject,
      backgroundColor: theme.color.bgColor,
    },
    /**
     * Loading indicator container
     * Centers the activity indicator over the image
     */
    loader: {
      ...StyleSheet.absoluteFillObject,
      justifyContent: 'center',
      alignItems: 'center',
    },
    /**
     * Skeleton container for loading state
     * Covers the entire image area with skeleton content
     */
    skeletonContainer: {
      ...StyleSheet.absoluteFillObject,
      borderRadius: 8,
    },
  });
