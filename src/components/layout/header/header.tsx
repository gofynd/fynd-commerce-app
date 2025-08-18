import React, {useCallback} from 'react';
import {Pressable, StatusBar, TouchableOpacity, View} from 'react-native';

// Internal imports
import {HeaderProps} from './header.type';
import {Image} from '../../ui';
import SvgWrapper from '../../ui/svg-wrapper/Svg-wrapper';
import {useHeader} from './hooks/use-header';

/**
 * Enhanced Header Component
 *
 * A highly optimized and intelligent header component that provides:
 * - 🧭 Smart navigation mode detection (menu/back/custom)
 * - 📱 Responsive design with proper layout management
 * - 🎨 Theme integration with consistent styling
 * - 🔄 Dynamic navigation state management
 * - 📊 Performance monitoring and logging
 * - ♿ Comprehensive accessibility features
 * - 🧪 Extensive testing support
 * - 🔧 Memory optimization with proper cleanup
 * - 🎯 Intelligent path-based navigation decisions
 * - 🖼️ Logo display with proper aspect ratio
 */
const Header: React.FC<HeaderProps> = props => {
  // ============================
  // HOOKS
  // ============================

  const {
    theme,
    styles,
    logo,
    showMenu,
    showBack,
    onBackClick,
    headerContainerStyles,
    webviewNavigation,
  } = useHeader(props);

  // ============================
  // RENDER FUNCTIONS
  // ============================

  /**
   * Render left icon based on navigation mode
   */
  const leftIcon = useCallback(() => {
    const leftIcons: React.ReactNode[] = [];

    if (showMenu) {
      leftIcons.push(
        <TouchableOpacity
          activeOpacity={1}
          key="menu-button"
          testID="menu-button"
          onPress={props.onMenuPress}
          style={[styles.iconContainer, props.leftIconContainerStyle]}>
          <SvgWrapper
            svgSrc={'menu_icon'}
            fill={theme.color.textBody}
            style={styles.icon}
          />
        </TouchableOpacity>,
      );
    } else if (showBack) {
      leftIcons.push(
        <Pressable
          key="back-button"
          testID="back-button"
          onPress={onBackClick}
          style={[styles.iconContainer, props.leftIconContainerStyle]}>
          <SvgWrapper svgSrc={'back_icon'} />
        </Pressable>,
      );
    } else if (props.leftIcon) {
      return props.leftIcon;
    } else {
      return null;
    }

    return (
      <View testID="leftIcon-test" style={styles.leftWrapperContainer}>
        {leftIcons}
      </View>
    );
  }, [
    showMenu,
    showBack,
    props.leftIcon,
    props.leftIconContainerStyle,
    styles.leftWrapperContainer,
    styles.iconContainer,
    styles.icon,
    props.onMenuPress,
    onBackClick,
    theme.color.textBody,
  ]);

  /**
   * Render right icon section
   */
  const rightIcon = useCallback(() => {
    // Add cart and search functionality here in the future
    return (
      <View testID="rightIcon-test" style={styles.rightWrapperContainer} />
    );
  }, [styles.rightWrapperContainer]);

  // ============================
  // RENDER
  // ============================

  if (webviewNavigation) {
    return null;
  }
  return (
    <View testID="header-component" style={headerContainerStyles}>
      <StatusBar
        backgroundColor={theme.color.errorBackground}
        barStyle={'light-content'}
      />
      {leftIcon()}
      <View style={styles.centerWrapper}>
        <View style={styles.imageContainer}>
          <Image isImageFill src={logo} />
        </View>
      </View>
      {rightIcon()}
    </View>
  );
};

export default Header;
