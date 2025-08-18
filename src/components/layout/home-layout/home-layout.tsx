import React, {useCallback, useEffect, useMemo} from 'react';
import {View, useWindowDimensions, StyleSheet} from 'react-native';
import {Pressable} from 'react-native-gesture-handler';
import Animated, {
  interpolate,
  interpolateColor,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
  useAnimatedReaction,
  runOnJS,
  Easing,
} from 'react-native-reanimated';
import CustomDrawerContent from '../drawer/custom-drawer-content';
import {useWebView} from '../../../shared/hooks/use-web-view';
import {useApplicationConfig} from '../../../shared/hooks/use-application-config';
import BottomTab from '../bottom-tab/bottom-tab';

const ANIMATION_DURATION = 500;
const DRAWER_WIDTH_RATIO = 0.5;
const CONTENT_SCALE_MIN = 0.7;

// Easing configurations for different animation types
const EASING_CONFIG = {
  menu: {
    duration: ANIMATION_DURATION,
    easing: Easing.bezier(0.25, 0.1, 0.25, 1), // Smooth ease-in-out
  },
  overlay: {
    duration: ANIMATION_DURATION * 0.8,
    easing: Easing.out(Easing.cubic), // Quick fade out
  },
  content: {
    duration: ANIMATION_DURATION,
    easing: Easing.bezier(0.4, 0.0, 0.2, 1), // Material Design easing
  },
};

export default function HomeLayout({
  headerComponent,
  contentComponent,
  open,
  onClose,
}: {
  headerComponent: () => React.ReactNode;
  contentComponent: () => React.ReactNode;
  open: boolean;
  onClose: () => void;
}) {
  const {width} = useWindowDimensions();
  const progress = useSharedValue(0);
  const {currentPath} = useWebView();
  const {webSiteDomain} = useApplicationConfig();
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);

  const toggleMenu = useCallback(
    (target: number) => {
      progress.value = withTiming(target, EASING_CONFIG.menu);
    },
    [progress],
  );

  useEffect(() => {
    if (open) {
      toggleMenu(1);
    } else {
      toggleMenu(0);
    }
  }, [open, toggleMenu]);

  // Sync React state with shared value when menu is fully open/closed
  useAnimatedReaction(
    () => progress.value,
    (current, prev) => {
      if (current === 1 && prev !== 1) {
        runOnJS(setIsMenuOpen)(true);
      }
      if (current === 0 && prev !== 0) {
        runOnJS(setIsMenuOpen)(false);
      }
    },
    [],
  );

  const drawerStyle = useAnimatedStyle(() => ({
    backgroundColor: interpolateColor(
      progress.value,
      [0, 1],
      ['red', 'transparent'],
    ),
    transform: [{scale: interpolate(progress.value, [0, 1], [2, 1])}],
    opacity: interpolate(progress.value, [0, 1], [0, 1]),
  }));

  const contentStyle = useAnimatedStyle(() => ({
    transform: [
      {
        translateX: interpolate(
          progress.value,
          [0, 1],
          [0, width * DRAWER_WIDTH_RATIO],
        ),
      },
      {
        scale: interpolate(progress.value, [0, 1], [1, CONTENT_SCALE_MIN]),
      },
    ],
  }));

  const overlayStyle = useAnimatedStyle(() => ({
    opacity: interpolate(progress.value, [0, 1], [0, 1]),
  }));

  const overlayComponent = useMemo(
    () => (
      <Animated.View
        style={[styles.overlay, overlayStyle]}
        pointerEvents={isMenuOpen ? 'auto' : 'none'}>
        {isMenuOpen && (
          <Pressable
            style={styles.overlayPressable}
            onPress={() => {
              toggleMenu(0);
              onClose?.();
            }}
          />
        )}
      </Animated.View>
    ),
    [isMenuOpen, overlayStyle, toggleMenu, onClose],
  );

  return (
    <View style={styles.container}>
      {/* Drawer Background */}
      <View style={[styles.drawer]}>
        <Animated.View
          pointerEvents="auto"
          style={[styles.drawerBackground, drawerStyle]}>
          <CustomDrawerContent
            onClose={() => {
              toggleMenu(0);
              onClose?.();
            }}
          />
        </Animated.View>
      </View>

      {/* Main Content */}
      <Animated.View style={[styles.contentContainer, contentStyle]}>
        {headerComponent()}
        {contentComponent()}
        {currentPath === 'https://' + webSiteDomain + '/' ? (
          <BottomTab />
        ) : null}
        {overlayComponent}
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  drawer: {
    flex: 1,
    backgroundColor: 'red',
  },
  drawerText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#fff',
  },
  contentContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    zIndex: 10,
    backgroundColor: 'white',
    elevation: 10,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  header: {
    backgroundColor: 'red',
    height: 100,
    width: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  menuButton: {
    padding: 10,
  },
  menuText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#fff',
  },
  content: {
    flex: 1,
    backgroundColor: 'blue',
    justifyContent: 'center',
    alignItems: 'center',
  },
  contentText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#fff',
  },
  overlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    zIndex: 11,
  },
  overlayPressable: {
    flex: 1,
  },
  drawerBackground: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    zIndex: 0,
    backgroundColor: 'red',
  },
});
