import React, {FC, useMemo, useCallback} from 'react';
import {Platform, View} from 'react-native';
import {ScrollView} from 'react-native';
import {KEYBOARD_BEHAVIOR, PLATFORM} from '../../../app/constants/constent';
import {ContainerProps} from './container.type';
import Loader from '../loader/loader';
import getContainerStyles from './container.style';
import Logger from '../../../shared/utils/logger';
import {
  KeyboardAwareScrollView,
  KeyboardAvoidingView,
} from 'react-native-keyboard-controller';
import Header from '../../layout/header/header';
import {useThemedStyles} from '../../../shared/hooks/use-themed-styles';

// Constants
const KEYBOARD_OFFSET_IOS = 50;
const KEYBOARD_OFFSET_ANDROID = 70;
const DEFAULT_LOADER_SIZE = 'large';

/** Component identifier for logging */
const COMPONENT_TAG = 'Container';

/** Default test IDs */
const TEST_IDS = {
  MAIN: 'container-main',
  SCROLL_VIEW: 'container-scroll-view',
  KEYBOARD_AVOIDING_VIEW: 'container-keyboard-avoiding-view',
  LOADER: 'container-loader',
} as const;

/** Container render modes */
type ContainerRenderMode =
  | 'basic'
  | 'scroll-only'
  | 'keyboard-only'
  | 'keyboard-scroll-combined';

/**
 * Container Component
 *
 * A highly flexible and performant container component that provides:
 * - 🔄 Scrollable content with customizable scroll behavior
 * - ⌨️ Keyboard avoidance for optimal mobile UX
 * - 🔄 Loading state management with integrated loader
 * - 🎨 Theme integration for consistent styling
 * - 📱 Platform-specific optimizations
 * - 🧪 Comprehensive testing support
 *
 * @param {ContainerProps} props - Container component props
 * @param {boolean} [props.scrollEnable=false] - Enable scroll functionality
 * @param {ViewStyle} [props.containerStyle] - Main container styles
 * @param {ScrollViewProps} [props.scrollProps] - ScrollView props
 * @param {React.ReactNode} [props.children] - Child components
 * @param {boolean} [props.keyBoardAvoid=false] - Enable keyboard avoidance
 * @param {ViewStyle} [props.containerScrollStyle] - Scroll container styles
 * @param {ViewStyle} [props.keyBoardStyle] - Keyboard avoiding view styles
 * @param {boolean} [props.loading=false] - Show loading state
 * @param {string} [props.testID] - Test ID for the container
 * @param {boolean} [props.showHeader=false] - Show header
 *
 * @returns {React.JSX.Element} The container component
 *
 * @example
 * ```tsx
 * // Basic usage
 * <Container>
 *   <Text>Simple content</Text>
 * </Container>
 *
 * // With scroll and keyboard avoidance
 * <Container scrollEnable keyBoardAvoid loading={isLoading}>
 *   <Text>Advanced content</Text>
 * </Container>
 *
 * // With custom styling
 * <Container
 *   containerStyle={{backgroundColor: 'white'}}
 *   keyBoardStyle={{padding: 20}}
 * >
 *   <Text>Styled content</Text>
 * </Container>
 * ```
 */
const Container: FC<ContainerProps> = ({
  scrollEnable = false,
  containerStyle,
  scrollProps,
  children,
  keyBoardAvoid = false,
  containerScrollStyle,
  keyBoardStyle,
  loading = false,
  testID,
  style = {},
  showHeader,
}) => {
  // ============================
  // HOOKS & STATE
  // ============================

  const styles = useThemedStyles(getContainerStyles);

  // ============================
  // MEMOIZED VALUES
  // ============================

  /**
   * Determine the render mode based on props
   * This optimization helps avoid unnecessary re-renders
   */
  const renderMode = useMemo((): ContainerRenderMode => {
    if (scrollEnable && keyBoardAvoid) {
      Logger.debug(COMPONENT_TAG, 'Render mode: keyboard-scroll-combined');
      return 'keyboard-scroll-combined';
    }
    if (keyBoardAvoid) {
      Logger.debug(COMPONENT_TAG, 'Render mode: keyboard-only');
      return 'keyboard-only';
    }
    if (scrollEnable) {
      Logger.debug(COMPONENT_TAG, 'Render mode: scroll-only');
      return 'scroll-only';
    }

    Logger.debug(COMPONENT_TAG, 'Render mode: basic');
    return 'basic';
  }, [scrollEnable, keyBoardAvoid]);

  /**
   * Calculate keyboard vertical offset based on platform
   * Memoized to prevent recalculation on every render
   */
  const keyboardVerticalOffset = useMemo(() => {
    const offset =
      Platform.OS === PLATFORM.IOS
        ? KEYBOARD_OFFSET_IOS
        : KEYBOARD_OFFSET_ANDROID;

    Logger.debug(
      COMPONENT_TAG,
      `Keyboard offset for ${Platform.OS}: ${offset}px`,
    );
    return offset;
  }, []);

  /**
   * Determine keyboard behavior based on platform
   * iOS uses padding, Android uses default behavior
   */
  const keyboardBehavior = useMemo(() => {
    const behavior =
      Platform.OS === PLATFORM.IOS ? KEYBOARD_BEHAVIOR.PADDING : undefined;
    Logger.debug(
      COMPONENT_TAG,
      `Keyboard behavior for ${Platform.OS}: ${behavior || 'default'}`,
    );
    return behavior;
  }, []);

  /**
   * Memoized test ID resolution
   * Provides fallback test IDs for better testing support
   */
  const resolvedTestIds = useMemo(() => {
    const ids = {
      main: testID || TEST_IDS.MAIN,
      scrollView: testID || TEST_IDS.SCROLL_VIEW,
      keyboardAvoidingView: testID || TEST_IDS.KEYBOARD_AVOIDING_VIEW,
      loader: TEST_IDS.LOADER,
    };

    Logger.debug(COMPONENT_TAG, 'Resolved test IDs:', ids);
    return ids;
  }, [testID]);

  // ============================
  // RENDER FUNCTIONS
  // ============================

  /**
   * Render the main content view
   * Memoized with useCallback to prevent unnecessary re-renders
   */
  const renderMainView = useCallback(() => {
    Logger.debug(COMPONENT_TAG, 'Rendering main view', {
      hasChildren: !!children,
      hasCustomStyle: !!containerStyle,
    });

    return (
      <View style={[styles.mainViewStyle, containerStyle]}>
        {showHeader ? <Header /> : null}
        {children}
      </View>
    );
  }, [children, containerStyle, showHeader, styles.mainViewStyle]);

  /**
   * Render the loading component
   * Only renders when loading is true
   */
  const renderLoader = useCallback(() => {
    if (!loading) {
      return null;
    }

    Logger.debug(COMPONENT_TAG, 'Rendering loader component');

    return (
      <Loader
        loading={loading}
        size={DEFAULT_LOADER_SIZE}
        testID={resolvedTestIds.loader}
      />
    );
  }, [loading, resolvedTestIds.loader]);

  /**
   * Render scrollable content
   * Optimized with proper scroll configuration
   */
  const renderScrollView = useCallback(() => {
    Logger.debug(COMPONENT_TAG, 'Rendering scroll view', {
      hasScrollProps: !!scrollProps,
      hasCustomScrollStyle: !!containerScrollStyle,
    });

    return (
      <View style={styles.flex1}>
        <ScrollView
          style={styles.flex1}
          nestedScrollEnabled={true}
          keyboardShouldPersistTaps="handled"
          keyboardDismissMode="on-drag"
          contentContainerStyle={[styles.ScrollViewStyle, containerScrollStyle]}
          testID={resolvedTestIds.scrollView}
          {...scrollProps}>
          {renderMainView()}
        </ScrollView>
      </View>
    );
  }, [
    styles.flex1,
    styles.ScrollViewStyle,
    containerScrollStyle,
    resolvedTestIds.scrollView,
    scrollProps,
    renderMainView,
  ]);

  /**
   * Render content based on scroll configuration
   * Optimized decision making for content rendering
   */
  const renderContent = useCallback(() => {
    if (scrollEnable) {
      Logger.debug(COMPONENT_TAG, 'Rendering scrollable content');
      return renderScrollView();
    }

    Logger.debug(COMPONENT_TAG, 'Rendering static content');
    return renderMainView();
  }, [scrollEnable, renderScrollView, renderMainView]);

  // ============================
  // RENDER LOGIC
  // ============================

  Logger.debug(COMPONENT_TAG, 'Container render initiated', {
    renderMode,
    loading,
    hasChildren: !!children,
    platform: Platform.OS,
  });

  // Combined keyboard avoidance and scrolling
  if (renderMode === 'keyboard-scroll-combined') {
    Logger.info(COMPONENT_TAG, 'Rendering keyboard-aware scroll view');

    return (
      <KeyboardAwareScrollView
        bottomOffset={KEYBOARD_OFFSET_IOS}
        style={style}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={styles.ScrollViewStyle}
        testID={resolvedTestIds.keyboardAvoidingView}>
        {renderMainView()}
        {renderLoader()}
      </KeyboardAwareScrollView>
    );
  }

  // Keyboard avoidance only
  if (renderMode === 'keyboard-only') {
    Logger.info(COMPONENT_TAG, 'Rendering keyboard avoiding view');

    return (
      <KeyboardAvoidingView
        style={[styles.flexJustifyCenter, keyBoardStyle, style]}
        keyboardVerticalOffset={keyboardVerticalOffset}
        behavior={keyboardBehavior}
        testID={resolvedTestIds.keyboardAvoidingView}>
        {renderContent()}
        {renderLoader()}
      </KeyboardAvoidingView>
    );
  }

  // Basic container (with or without scroll)
  Logger.info(COMPONENT_TAG, 'Rendering basic container');

  return (
    <View style={[styles.flex1, style]} testID={resolvedTestIds.main}>
      {renderContent()}
      {renderLoader()}
    </View>
  );
};

// ============================
// PERFORMANCE OPTIMIZATION
// ============================

/**
 * Memoized export to prevent unnecessary re-renders
 * Only re-renders when props actually change
 */
export default React.memo(Container, (prevProps, nextProps) => {
  // Custom comparison for performance optimization
  const propsToCompare: (keyof ContainerProps)[] = [
    'scrollEnable',
    'keyBoardAvoid',
    'loading',
    'testID',
  ];

  const isEqual = propsToCompare.every(
    prop => prevProps[prop] === nextProps[prop],
  );

  // Deep comparison for style objects
  const stylesEqual =
    JSON.stringify(prevProps.containerStyle) ===
      JSON.stringify(nextProps.containerStyle) &&
    JSON.stringify(prevProps.keyBoardStyle) ===
      JSON.stringify(nextProps.keyBoardStyle) &&
    JSON.stringify(prevProps.containerScrollStyle) ===
      JSON.stringify(nextProps.containerScrollStyle);

  // Children comparison
  const childrenEqual = prevProps.children === nextProps.children;

  const shouldNotRerender = isEqual && stylesEqual && childrenEqual;

  if (!shouldNotRerender) {
    Logger.debug(COMPONENT_TAG, 'Container re-rendering due to prop changes');
  }

  return shouldNotRerender;
});
