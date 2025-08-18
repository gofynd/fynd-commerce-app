import React, {useState, useCallback, useMemo} from 'react';
import {
  View,
  Image as RNImage,
  ViewStyle,
  NativeSyntheticEvent,
  ImageLoadEventData,
  ImageErrorEventData,
} from 'react-native';
import FastImage, {
  Source,
  ResizeMode,
  OnLoadEvent,
} from '@d11/react-native-fast-image';
import {AutoSkeletonView} from 'react-native-auto-skeleton';

// Internal imports
import {ImageProps} from './image.type';
import {useCustomTheme} from '../../../shared/hooks/use-custom-theme';
import {getImageStyle} from './image.style';
import Logger from '../../../shared/utils/logger';
import {useThemedStyles} from '../../../shared/hooks/use-themed-styles';

// ============================
// CONSTANTS
// ============================

/** Component identifier for logging */
const COMPONENT_TAG = 'Image';

/** Default aspect ratio for images */
const DEFAULT_ASPECT_RATIO = 1;

/** Default background color while loading */
const DEFAULT_BACKGROUND_COLOR = '#ffffff';

/** Default test IDs */
const TEST_IDS = {
  LOADER: 'image-loader',
  OVERLAY: 'image-overlay',
} as const;

/** FastImage resize modes mapping */
const RESIZE_MODES: Record<string, ResizeMode> = {
  COVER: FastImage.resizeMode.cover,
  CONTAIN: FastImage.resizeMode.contain,
  STRETCH: FastImage.resizeMode.stretch,
  CENTER: FastImage.resizeMode.center,
} as const;

// ============================
// TYPES
// ============================

/** Image loading states */
type ImageLoadingState = 'loading' | 'loaded' | 'error' | 'fallback';

/** Image source configuration */
interface ImageSourceConfig {
  source: Source | number;
  isFallback: boolean;
  sourceUrl: string;
}

// ============================
// MAIN COMPONENT
// ============================

/**
 * Enhanced Image Component
 *
 * A highly optimized image component that provides:
 * - 🖼️ FastImage integration for superior performance
 * - 🔄 Intelligent loading states and error handling
 * - 🎯 Fallback placeholder support
 * - 📏 Flexible aspect ratio controls
 * - 🎨 Overlay functionality with theme integration
 * - ♿ Comprehensive accessibility features
 * - 🧪 Extensive testing support
 * - 📊 Performance monitoring and logging
 * - 🎭 Multiple resize modes
 * - 🔧 Memory optimization
 * - 💀 Skeleton loading with react-native-auto-skeleton
 *
 * @param {ImageProps} props - The image component props
 * @param {string|number} props.src - Source URL for the image or imported image (required)
 * @param {string|number} [props.placeholder] - Fallback image URL or imported image when main image fails
 * @param {string|number} [props.fallbackImage] - Fallback image URL or imported image when src is empty or fails
 * @param {string} [props.alt] - Accessibility label for screen readers
 * @param {number} [props.aspectRatio=1] - Aspect ratio for the image container
 * @param {string} [props.backgroundColor='#ffffff'] - Background color while loading
 * @param {boolean} [props.isImageFill=false] - Whether image should fill container
 * @param {boolean} [props.isFixedAspectRatio=false] - Whether to use fixed aspect ratio (true) or calculate from image dimensions (false)
 * @param {boolean} [props.showOverlay=false] - Whether to show overlay
 * @param {string} [props.overlayColor] - Custom overlay color
 * @param {StyleProp<ImageStyle>} [props.style] - Additional image styles
 * @param {() => void} [props.onLoad] - Callback when image loads successfully
 * @param {() => void} [props.onError] - Callback when image fails to load
 * @param {string} [props.testID] - Test ID for testing purposes
 * @param {StyleProp<ViewStyle>} [props.containerStyle] - Container styles
 *
 * @returns {React.JSX.Element} The enhanced image component
 *
 * @example
 * ```tsx
 * // Basic usage
 * <Image
 *   src="https://example.com/image.jpg"
 *   alt="Product image"
 * />
 *
 * // With imported image
 * <Image
 *   src={require('./assets/image.png')}
 *   alt="Product image"
 * />
 *
 * // With imported image
 * <Image
 *   src={require('./assets/image.png')}
 *   alt="Product image"
 * />
 *
 * // With fallback and aspect ratio
 * <Image
 *   src="https://example.com/image.jpg"
 *   placeholder="https://example.com/placeholder.jpg"
 *   fallbackImage={require('./assets/fallback.png')}
 *   alt="Product image"
 *   aspectRatio={16/9}
 *   onLoad={() => console.log('Image loaded')}
 *   onError={() => console.log('Image failed')}
 * />
 *
 * // With overlay and custom styling
 * <Image
 *   src="https://example.com/image.jpg"
 *   showOverlay
 *   overlayColor="rgba(0,0,0,0.5)"
 *   isImageFill
 *   containerStyle={{borderRadius: 8}}
 * />
 * ```
 */

/**
 * Swap out (or inject) the existing `resize-h:<h>` and/or `resize-w:<w>` blocks,
 * or replace an `/original/` segment, in a Fynd CDN/Pixelbin URL.
 *
 * Only replaces—never injects in a URL that has no resize/original segment.
 *
 * @param url    The original URL, e.g. ".../resize-h:165,w:800/..." or ".../original/..."
 * @param width  New width in px (optional)
 * @param height New height in px (optional)
 * @returns      URL with updated dims, or original if no matching segment to replace
 */
/**
 * Swap out (or inject) the existing `resize-h:<h>` and/or `resize-w:<w>` blocks
 * in a Fynd CDN/Pixelbin URL.
 *
 * @param url    The original URL, e.g. ".../resize-h:165,w:800/..."
 * @param width  New width in px (optional)
 * @param height New height in px (optional)
 * @returns      URL with updated dims, or original if nothing to do
 */
/**
 * Swap out (or inject) the existing `resize-h:<h>` and/or `resize-w:<w>` blocks
 * in a Fynd CDN/Pixelbin URL.
 *
 * @param url    The original URL, e.g. ".../resize-h:165,w:800/..."
 * @param width  New width in px (optional)
 * @param height New height in px (optional)
 * @returns      URL with updated dims, or original if nothing to do
 */
/**
 * Swap out (or inject) the existing `resize-…` block or the word `original`
 * in a Fynd CDN/Pixelbin URL.
 */
export function applyResizeParams(
  url: string,
  width?: number,
  height?: number,
): string {
  // 1) Nothing to do if neither dimension was passed
  if (width == null && height == null) {
    return url;
  }

  // 2) Build the replacement segment
  let replacement: string;
  if (width != null && height != null) {
    replacement = `resize-h:${height},w:${width}`;
  } else if (width != null) {
    replacement = `resize-w:${width}`;
  } else {
    replacement = `resize-h:${height}`;
  }

  // 3) Explicit regexes for clarity
  const combinedRe = /resize-h:\d+,w:\d+/;
  const widthRe = /resize-w:\d+/;
  const heightRe = /resize-h:\d+/;
  const originalRe = /original/;

  // 4) One finder that matches any of them
  const finder = new RegExp(
    [
      combinedRe.source,
      widthRe.source,
      heightRe.source,
      originalRe.source,
    ].join('|'),
  );

  // 5) If found, swap out the *first* occurrence
  if (finder.test(url)) {
    const result = url.replace(finder, replacement);
    return result;
  }

  // 6) Nothing matched → leave URL unchanged
  return url;
}

const Image: React.FC<ImageProps> = ({
  imageWidth,
  imageHeight,
  src,
  placeholder,
  fallbackImage,
  alt,
  aspectRatio = DEFAULT_ASPECT_RATIO,
  backgroundColor = DEFAULT_BACKGROUND_COLOR,
  isImageFill = false,
  isFixedAspectRatio = false,
  showOverlay = false,
  overlayColor,
  style: _style,
  onLoad,
  onError,
  testID,
  containerStyle,
  ..._rest
}) => {
  // ============================
  // HOOKS & STATE
  // ============================

  const [loadingState, setLoadingState] =
    useState<ImageLoadingState>('loading');
  const [hasError, setHasError] = useState(false);
  const [imageDimensions, setImageDimensions] = useState<{
    width: number;
    height: number;
  } | null>(null);
  const theme = useCustomTheme();
  const styles = useThemedStyles(getImageStyle);

  // ============================
  // MEMOIZED VALUES
  // ============================

  /**
   * Determine image source configuration based on error state and fallback options
   * Optimized to prevent unnecessary re-calculations
   */
  const imageSourceConfig = useMemo((): ImageSourceConfig => {
    // Check if src is empty or invalid
    const isSrcEmpty = !src || (typeof src === 'string' && src.trim() === '');

    // Determine which source to use based on priority:
    // 1. If src is empty, use fallbackImage
    // 2. If has error and has placeholder, use placeholder
    // 3. If has error and has fallbackImage, use fallbackImage
    // 4. Otherwise use src
    let actualSrc: string | number;
    let isFallback = false;

    if (isSrcEmpty && fallbackImage) {
      actualSrc = fallbackImage;
      isFallback = true;
    } else if (hasError && placeholder) {
      actualSrc = placeholder;
      isFallback = true;
    } else if (hasError && fallbackImage) {
      actualSrc = fallbackImage;
      isFallback = true;
    } else {
      actualSrc = src;
      isFallback = false;
    }

    let finalSrc: string | number = actualSrc;
    if (typeof actualSrc === 'string') {
      finalSrc = applyResizeParams(actualSrc, imageWidth, imageHeight);
    }

    // 4) convert to FastImage source
    const sourceVal: Source | number =
      typeof finalSrc === 'string' ? {uri: finalSrc} : finalSrc;

    Logger.debug(COMPONENT_TAG, 'Image source configuration', {
      originalSrc: src,
      actualSrc: actualSrc,
      isFallback,
      hasPlaceholder: !!placeholder,
      hasFallbackImage: !!fallbackImage,
      isSrcEmpty,
    });

    return {
      source: sourceVal,
      isFallback,
      sourceUrl: typeof finalSrc === 'string' ? finalSrc : 'imported-image',
    };
  }, [src, placeholder, fallbackImage, hasError, imageWidth, imageHeight]);

  /**
   * Determine resize mode based on fill preference
   * Memoized to prevent unnecessary re-calculations
   */
  const resizeMode = useMemo((): ResizeMode => {
    const mode = isImageFill ? RESIZE_MODES.COVER : RESIZE_MODES.CONTAIN;
    Logger.debug(COMPONENT_TAG, `Resize mode: ${mode}`, {isImageFill});
    return mode;
  }, [isImageFill]);

  /**
   * Calculate dynamic aspect ratio from image dimensions
   */
  const dynamicAspectRatio = useMemo(() => {
    // If isFixedAspectRatio is true, use the provided aspectRatio
    if (isFixedAspectRatio) {
      return aspectRatio;
    }

    // If we have image dimensions, calculate the natural aspect ratio
    if (
      imageDimensions &&
      imageDimensions.width > 0 &&
      imageDimensions.height > 0
    ) {
      const calculatedRatio = imageDimensions.width / imageDimensions.height;
      Logger.debug(COMPONENT_TAG, 'Using calculated aspect ratio', {
        width: imageDimensions.width,
        height: imageDimensions.height,
        ratio: calculatedRatio,
      });
      return calculatedRatio;
    }

    // When isFixedAspectRatio is false and no dimensions available, don't apply aspect ratio
    Logger.debug(
      COMPONENT_TAG,
      'No aspect ratio applied - waiting for dimensions',
      {
        aspectRatio,
        hasImageDimensions: !!imageDimensions,
        isFixedAspectRatio,
      },
    );
    return undefined;
  }, [imageDimensions, isFixedAspectRatio, aspectRatio]);

  /**
   * Calculate container styles with performance optimization
   */
  const containerStyles = useMemo(() => {
    const containerStyleObject: ViewStyle = {
      backgroundColor,
      width: '100%' as const,
    };

    // Only apply aspect ratio if it's defined
    if (dynamicAspectRatio !== undefined) {
      containerStyleObject.aspectRatio = dynamicAspectRatio;
    }

    const baseStyles = [
      styles.container,
      containerStyleObject,
      ...(isImageFill ? [styles.fill] : []),
      containerStyle,
    ].filter(Boolean);

    Logger.debug(COMPONENT_TAG, 'Container styles calculated', {
      backgroundColor,
      width: '100%',
      aspectRatio: dynamicAspectRatio,
      isImageFill,
      hasImageDimensions: !!imageDimensions,
      isFixedAspectRatio,
    });

    return baseStyles;
  }, [
    styles.container,
    styles.fill,
    backgroundColor,
    dynamicAspectRatio,
    isImageFill,
    containerStyle,
    imageDimensions,
    isFixedAspectRatio,
  ]);

  /**
   * Calculate overlay styles with theme integration
   */
  const overlayStyles = useMemo(() => {
    if (!showOverlay) {
      return null;
    }

    const baseOverlayStyle = overlayColor
      ? [styles.overlay, {backgroundColor: overlayColor}]
      : styles.overlay;

    Logger.debug(COMPONENT_TAG, 'Overlay styles calculated', {
      showOverlay,
      customColor: overlayColor,
      usingThemeColor: !overlayColor,
    });

    return baseOverlayStyle;
  }, [showOverlay, overlayColor, styles.overlay]);

  /**
   * Resolve test IDs with fallbacks
   */
  const resolvedTestIds = useMemo(() => {
    const ids = {
      main: testID,
      loader: testID ? `${testID}-loader` : TEST_IDS.LOADER,
      overlay: testID ? `${testID}-overlay` : TEST_IDS.OVERLAY,
    };

    Logger.debug(COMPONENT_TAG, 'Test IDs resolved', ids);
    return ids;
  }, [testID]);

  // ============================
  // EVENT HANDLERS
  // ============================

  /**
   * Handle successful image load for FastImage
   * Optimized with useCallback to prevent unnecessary re-renders
   */
  const handleFastImageLoad = useCallback(
    (event: OnLoadEvent) => {
      const {width, height} = event.nativeEvent;

      Logger.info(COMPONENT_TAG, 'FastImage loaded successfully', {
        src: imageSourceConfig.sourceUrl,
        isFallback: imageSourceConfig.isFallback,
        dimensions: {width, height},
        loadingState: 'loaded',
      });

      setImageDimensions({width, height});
      setLoadingState('loaded');
      onLoad?.();
    },
    [imageSourceConfig.sourceUrl, imageSourceConfig.isFallback, onLoad],
  );

  /**
   * Handle successful image load for RNImage
   * Optimized with useCallback to prevent unnecessary re-renders
   */
  const handleRNImageLoad = useCallback(
    (event: NativeSyntheticEvent<ImageLoadEventData>) => {
      const {width, height} = event.nativeEvent?.source || {
        width: 0,
        height: 0,
      };

      Logger.info(COMPONENT_TAG, 'RNImage loaded successfully', {
        src: imageSourceConfig.sourceUrl,
        isFallback: imageSourceConfig.isFallback,
        dimensions: {width, height},
        event: event.nativeEvent,
        loadingState: 'loaded',
      });

      setImageDimensions({width, height});
      setLoadingState('loaded');
      onLoad?.();
    },
    [imageSourceConfig.sourceUrl, imageSourceConfig.isFallback, onLoad],
  );

  /**
   * Handle image load error for FastImage (no parameters)
   */
  const handleFastImageError = useCallback(() => {
    Logger.error(COMPONENT_TAG, 'FastImage failed to load', {
      src,
      hasPlaceholder: !!placeholder,
      hasFallbackImage: !!fallbackImage,
      isAlreadyFallback: hasError,
    });

    // If we haven't tried fallback yet and have a placeholder
    if (!hasError && placeholder) {
      Logger.info(COMPONENT_TAG, 'Attempting fallback to placeholder', {
        placeholder,
      });

      setHasError(true);
      setLoadingState('fallback');
    } else if (!hasError && fallbackImage) {
      // Try fallbackImage if placeholder is not available
      Logger.info(COMPONENT_TAG, 'Attempting fallback to fallbackImage', {
        fallbackImage,
      });

      setHasError(true);
      setLoadingState('fallback');
    } else {
      // No fallback available or fallback also failed
      Logger.warn(COMPONENT_TAG, 'No fallback available or fallback failed');
      setLoadingState('error');
    }

    onError?.();
  }, [src, placeholder, fallbackImage, hasError, onError]);

  /**
   * Handle image load error for RNImage (with error parameter)
   */
  const handleRNImageError = useCallback(
    (e: NativeSyntheticEvent<ImageErrorEventData>) => {
      Logger.error(COMPONENT_TAG, 'RNImage failed to load', {
        src,
        hasPlaceholder: !!placeholder,
        hasFallbackImage: !!fallbackImage,
        isAlreadyFallback: hasError,
        error: e,
      });

      // If we haven't tried fallback yet and have a placeholder
      if (!hasError && placeholder) {
        Logger.info(COMPONENT_TAG, 'Attempting fallback to placeholder', {
          placeholder,
        });

        setHasError(true);
        setLoadingState('fallback');
      } else if (!hasError && fallbackImage) {
        // Try fallbackImage if placeholder is not available
        Logger.info(COMPONENT_TAG, 'Attempting fallback to fallbackImage', {
          fallbackImage,
        });

        setHasError(true);
        setLoadingState('fallback');
      } else {
        // No fallback available or fallback also failed
        Logger.warn(COMPONENT_TAG, 'No fallback available or fallback failed');
        setLoadingState('error');
      }

      onError?.();
    },
    [src, placeholder, fallbackImage, hasError, onError],
  );

  // ============================
  // RENDER HELPERS
  // ============================

  /**
   * Render skeleton loading indicator
   * Shows skeleton loader when loading, during fallback, or when dimensions are not yet calculated
   * Uses react-native-auto-skeleton for smooth gradient animation
   */
  const renderLoader = useCallback(() => {
    const shouldShowLoader =
      loadingState === 'loading' ||
      loadingState === 'fallback' ||
      (!isFixedAspectRatio && !imageDimensions);

    if (!shouldShowLoader) {
      return null;
    }

    Logger.debug(COMPONENT_TAG, 'Rendering skeleton loader', {
      loadingState,
      hasImageDimensions: !!imageDimensions,
      isFixedAspectRatio,
    });

    return (
      <View style={styles.loader} testID={resolvedTestIds.loader}>
        <AutoSkeletonView
          isLoading={true}
          shimmerBackgroundColor={theme.color.lightGray}
          gradientColors={[theme.color.lightGray, theme.color.white]}
          animationType="gradient">
          <View style={styles.fill} />
        </AutoSkeletonView>
      </View>
    );
  }, [
    loadingState,
    styles.loader,
    styles.fill,
    resolvedTestIds.loader,
    imageDimensions,
    isFixedAspectRatio,
    theme.color.lightGray,
    theme.color.white,
  ]);

  /**
   * Render overlay if enabled
   */
  const renderOverlay = useCallback(() => {
    if (!showOverlay || !overlayStyles) {
      return null;
    }

    Logger.debug(COMPONENT_TAG, 'Rendering overlay');

    return <View style={overlayStyles} testID={resolvedTestIds.overlay} />;
  }, [showOverlay, overlayStyles, resolvedTestIds.overlay]);

  // ============================
  // RENDER LOGIC
  // ============================

  Logger.debug(COMPONENT_TAG, 'Image component render initiated', {
    src,
    hasPlaceholder: !!placeholder,
    loadingState,
    hasError,
    isImageFill,
    showOverlay,
    aspectRatio,
  });

  // Don't render anything if we're in error state and have no placeholder
  if (loadingState === 'error' && !placeholder && !fallbackImage) {
    Logger.warn(
      COMPONENT_TAG,
      'Not rendering - error state with no placeholder or fallback',
    );
    return null;
  }

  // Check if we're dealing with an imported image (number)
  const isImportedImage = typeof imageSourceConfig.source === 'number';

  return (
    <View testID={resolvedTestIds.main} style={containerStyles}>
      {isImportedImage ? (
        <RNImage
          source={imageSourceConfig.source as number}
          style={styles.fill}
          resizeMode={resizeMode}
          onLoad={handleRNImageLoad}
          onError={handleRNImageError}
          accessibilityLabel={alt}
          accessibilityRole="image"
        />
      ) : (
        <FastImage
          source={imageSourceConfig.source}
          style={styles.fill}
          resizeMode={resizeMode}
          onLoad={handleFastImageLoad}
          onError={handleFastImageError}
          accessibilityLabel={alt}
          accessibilityRole="image"
        />
      )}
      {renderOverlay()}
      {renderLoader()}
    </View>
  );
};

// ============================
// PERFORMANCE OPTIMIZATION
// ============================

/**
 * Memoized export to prevent unnecessary re-renders
 * Uses custom comparison for optimal performance
 */
export default React.memo(Image, (prevProps, nextProps) => {
  // Critical props that should trigger re-render
  const criticalProps: (keyof ImageProps)[] = [
    'imageWidth',
    'imageHeight',
    'src',
    'placeholder',
    'fallbackImage',
    'isImageFill',
    'isFixedAspectRatio',
    'aspectRatio',
    'showOverlay',
    'overlayColor',
    'backgroundColor',
    'alt',
    'testID',
  ];

  // Check critical props
  const criticalPropsEqual = criticalProps.every(
    prop => prevProps[prop] === nextProps[prop],
  );

  // Deep comparison for style objects
  const stylesEqual =
    JSON.stringify(prevProps.style) === JSON.stringify(nextProps.style) &&
    JSON.stringify(prevProps.containerStyle) ===
      JSON.stringify(nextProps.containerStyle);

  // Callback comparison (reference equality is sufficient)
  const callbacksEqual =
    prevProps.onLoad === nextProps.onLoad &&
    prevProps.onError === nextProps.onError;

  const shouldNotRerender = criticalPropsEqual && stylesEqual && callbacksEqual;

  if (!shouldNotRerender) {
    Logger.debug(COMPONENT_TAG, 'Image re-rendering due to prop changes', {
      criticalPropsEqual,
      stylesEqual,
      callbacksEqual,
    });
  }

  return shouldNotRerender;
});
