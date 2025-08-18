import {ImageStyle, StyleProp, ViewStyle} from 'react-native';

/**
 * Enhanced image component props
 */
export interface ImageProps {
  imageWidth?: number | undefined;
  imageHeight?: number | undefined;
  /** Source URL for the image or imported image (required) */
  src: string | number;
  /** Fallback image URL or imported image when main image fails to load */
  placeholder?: string | number;
  /** Fallback image URL or imported image when src is empty or fails */
  fallbackImage?: string | number;
  /** Accessibility label for screen readers */
  alt?: string;
  /** Aspect ratio for the image container (width/height) */
  aspectRatio?: number | string;
  /** Background color while image is loading */
  backgroundColor?: string;
  /** Whether image should fill the entire container */
  isImageFill?: boolean;
  /** Whether to maintain the specified aspect ratio */
  isFixedAspectRatio?: boolean;
  /** Whether to show an overlay on top of the image */
  showOverlay?: boolean;
  /** Custom overlay color (overrides theme default) */
  overlayColor?: string;
  /** Array of image sources for different screen widths (future use) */
  sources?: SourceType[];
  /** Additional styles for the image */
  style?: StyleProp<ImageStyle>;
  /** Callback when image loads successfully */
  onLoad?: () => void;
  /** Callback when image fails to load */
  onError?: () => void;
  /** Test ID for testing purposes */
  testID?: string;
  /** Additional styles for the image container */
  containerStyle?: StyleProp<ViewStyle>;
}

/**
 * Image source type for responsive images
 */
type SourceType = {
  /** Screen width breakpoint */
  width?: number;
  /** Image URL for this breakpoint */
  url?: string;
};
