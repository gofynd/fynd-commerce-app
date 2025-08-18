import React, {useCallback, useMemo} from 'react';
import {View, TouchableWithoutFeedback} from 'react-native';
import {useSelector} from 'react-redux';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
} from 'react-native-reanimated';
import {useNavigate} from '../../../shared/hooks/use-navigate';
import {useWebView} from '../../../shared/hooks/use-web-view';
import Image from '../../ui/image/image';
import {Text} from '../../ui';
import {useFpi} from '../../../shared/hooks/use-fpi';
import {useApplicationConfig} from '../../../shared/hooks/use-application-config';
import {
  Navigation,
  NavigationItem,
} from '../../../app/types/platform-navigation.type';
import {useThemedStyles} from '../../../shared/hooks/use-themed-styles';
import {getBottomTabStyles} from './bottom-tab.style';

interface TabItemProps {
  item: Navigation;
  index: number;
  isActive: boolean;
  onPress: () => void;
}

const TabItem: React.FC<TabItemProps> = ({item, index, isActive, onPress}) => {
  const scale = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => {
    return {
      transform: [{scale: scale.value}],
    };
  });

  const handlePress = () => {
    scale.value = withSpring(1.1, {damping: 8, stiffness: 150}, () => {
      scale.value = withSpring(1);
    });
    onPress();
  };
  const styles = useThemedStyles(getBottomTabStyles);

  return (
    <TouchableWithoutFeedback key={`main-${index}`} onPress={handlePress}>
      <Animated.View
        style={[
          styles.tabItem,
          animatedStyle,
          isActive && styles.activeTabItem,
        ]}>
        <View style={styles.iconContainer}>
          {item.image ? (
            <Image
              src={item.image}
              style={[styles.icon, isActive && styles.activeIcon]}
            />
          ) : null}
        </View>
        <Text style={[styles.label, isActive && styles.activeLabel]}>
          {item.display}
        </Text>
      </Animated.View>
    </TouchableWithoutFeedback>
  );
};

const BottomTab = () => {
  const {fpi} = useFpi();
  const {items}: {items: NavigationItem[]} = useSelector(
    fpi.getters.NAVIGATION,
  );
  const {navigateToWeb} = useNavigate();
  const {currentPath} = useWebView();
  const {webSiteDomain} = useApplicationConfig();
  const styles = useThemedStyles(getBottomTabStyles);
  const navigationItems = useMemo(() => {
    return (
      items
        ?.find(item => item.slug === 'mobile-bottom')
        ?.navigation?.filter(item => item.active) || []
    );
  }, [items]);

  const handlePress = useCallback(
    (url: string, type: string) => {
      navigateToWeb?.('https://' + webSiteDomain + (url || '/' + type));
    },
    [navigateToWeb, webSiteDomain],
  );

  if (!navigationItems?.length) {
    return null;
  }
  return (
    <View style={styles.container}>
      {navigationItems.map((item, index: number) => {
        const isActive = currentPath === item?.action?.page?.url || '/';

        return (
          <TabItem
            key={`tab-${index}`}
            item={item}
            index={index}
            isActive={Boolean(isActive)}
            onPress={() =>
              handlePress(
                item.action?.page?.url || '/',
                item.action?.page?.type || '',
              )
            }
          />
        );
      })}
    </View>
  );
};

export default BottomTab;
