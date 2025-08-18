import React, {useCallback, useEffect, useRef, useState} from 'react';
import {
  AppState,
  AppStateStatus,
  Platform,
  StyleSheet,
  View,
} from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  cancelAnimation,
  runOnJS,
} from 'react-native-reanimated';
import Image from '../../ui/image/image';
import {useApplicationConfig} from '../../../shared/hooks/use-application-config';
import {CustomTheme} from '../../../app/types/theme.type';
import {useThemedStyles} from '../../../shared/hooks/use-themed-styles';
import Logger from '../../../shared/utils/logger';

const FADE_IN_MS_IOS = 220;
const FADE_OUT_MS = 220;

const BackgroundOverlayWrapper = ({children}: {children: React.ReactNode}) => {
  const TAG = 'BackgroundOverlayWrapper';
  const {logo} = useApplicationConfig();
  const styles = useThemedStyles(getBackgroundOverlayStyles);

  const appStateRef = useRef<AppStateStatus>(AppState.currentState);
  const [showOverlay, setShowOverlay] = useState(false);
  const [blockTouch, setBlockTouch] = useState(false);
  const overlayOpacity = useSharedValue(0);

  const show = useCallback(
    (phase: AppStateStatus | 'blur') => {
      Logger.debug(TAG, 'Show overlay', {phase, platform: Platform.OS});
      cancelAnimation(overlayOpacity);
      runOnJS(setShowOverlay)(true);
      runOnJS(setBlockTouch)(true);

      if (Platform.OS === 'ios' && phase === 'inactive') {
        // iOS: brief window to animate before background
        overlayOpacity.value = withTiming(1, {duration: FADE_IN_MS_IOS});
      } else {
        // Android or already backgrounded: snap visible
        overlayOpacity.value = 1;
      }
    },
    [overlayOpacity],
  );

  const hide = useCallback(() => {
    Logger.debug(TAG, 'Hide overlay');
    cancelAnimation(overlayOpacity);
    overlayOpacity.value = withTiming(0, {duration: FADE_OUT_MS}, () => {
      runOnJS(setShowOverlay)(false);
      runOnJS(setBlockTouch)(false);
    });
  }, [overlayOpacity]);

  const handleAppStateChange = useCallback(
    (next: AppStateStatus) => {
      const prev = appStateRef.current;
      appStateRef.current = next;
      Logger.debug(TAG, 'AppState changed', {prev, next});

      if (next === 'active') {
        hide();
      } else {
        // 'inactive' (iOS) or 'background'
        show(next);
      }
    },
    [hide, show],
  );

  // Primary AppState listener
  useEffect(() => {
    Logger.debug(TAG, 'Setting up AppState listener', {
      initial: appStateRef.current,
    });

    // If app starts non-active, ensure overlay is visible
    if (appStateRef.current !== 'active') {
      setShowOverlay(true);
      setBlockTouch(true);
      overlayOpacity.value = 1;
    }
    let sub: any;
    let unsubBlur: any;
    let unsubFocus: any;
    if (Platform.OS === 'ios') {
      sub = AppState.addEventListener('change', handleAppStateChange);
    } else {
      unsubBlur = AppState.addEventListener('blur', () => show('blur'));
      unsubFocus = AppState.addEventListener('focus', () => {
        if (AppState.currentState === 'active') {
          hide();
        }
      });
    }
    return () => {
      sub?.remove();
      unsubBlur?.remove();
      unsubFocus?.remove();
    };
  }, [handleAppStateChange, hide, overlayOpacity, show]);

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: overlayOpacity.value,
  }));

  useEffect(() => {
    Logger.debug(TAG, 'Overlay visibility', {showOverlay});
  }, [showOverlay]);

  return (
    <View style={styles.container}>
      {children}
      {/* Keep mounted; control hits via pointerEvents */}
      <Animated.View
        pointerEvents={blockTouch ? 'auto' : 'none'}
        style={[styles.overlay, animatedStyle]}>
        <Image src={logo || ''} style={styles.overlayImage} />
      </Animated.View>
    </View>
  );
};

const getBackgroundOverlayStyles = (theme: CustomTheme) =>
  StyleSheet.create({
    overlay: {
      ...StyleSheet.absoluteFillObject,
      backgroundColor: theme.color.bgColor,
      justifyContent: 'center',
      alignItems: 'center',
      zIndex: 1000,
      padding: '10%',
    },
    overlayImage: {
      width: '80%',
      height: '100%',
    },
    container: {
      flex: 1,
    },
  });

export default BackgroundOverlayWrapper;
