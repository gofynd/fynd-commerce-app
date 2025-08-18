import React, {useCallback, useMemo, useState} from 'react';
import {View, ScrollView, TouchableOpacity} from 'react-native';
import {useFpi} from '../../../shared/hooks/use-fpi';
import {useSelector} from 'react-redux';
import {useApplicationConfig} from '../../../shared/hooks/use-application-config';
import {useNavigate} from '../../../shared/hooks/use-navigate';
import {getCustomDrawerContentStyles} from './custom-drawer-content.styles';
import {Image, Text} from '../../ui';
import {useThemedStyles} from '../../../shared/hooks/use-themed-styles';
import SvgWrapper from '../../ui/svg-wrapper/Svg-wrapper';
import {
  Navigation,
  NavigationItem,
  SubNavigation,
} from '../../../app/types/platform-navigation.type';

function CustomDrawerContent({onClose}: {onClose: () => void}) {
  const {fpi} = useFpi();
  const {items}: {items: NavigationItem[]} = useSelector(
    fpi.getters.NAVIGATION,
  );
  // Updated state to handle multiple levels of nesting
  const [expandedItems, setExpandedItems] = useState<Set<string>>(new Set());
  const {navigateToWeb} = useNavigate();
  const {webSiteDomain, logo} = useApplicationConfig();
  const styles = useThemedStyles(getCustomDrawerContentStyles);

  // Memoize the navigation items to prevent unnecessary re-renders
  const navigationItems = useMemo(() => {
    return items?.[0]?.navigation?.filter(item => item.active) || [];
  }, [items]);

  const handleNavigation = useCallback(
    (
      url: string,
      type: string,
      query?: Record<string, any>,
      params?: Record<string, any>,
    ) => {
      let typeurl = '/' + type;

      // Build the URL with query parameters
      let finalUrl = url || typeurl;

      // Add query parameters if they exist
      if (query && Object.keys(query).length > 0) {
        const queryString = new URLSearchParams(query).toString();
        finalUrl += (finalUrl.includes('?') ? '&' : '?') + queryString;
      }

      console.log(
        'handleNavigationurl',
        finalUrl,
        url,
        type,
        typeurl,
        query,
        params,
      );
      navigateToWeb?.('https://' + webSiteDomain + finalUrl);
      setExpandedItems(new Set());
      onClose?.();
    },
    [navigateToWeb, webSiteDomain, onClose],
  );

  // Generate unique key for nested items
  const generateItemKey = useCallback((path: string[]) => {
    return path.join('-');
  }, []);

  // Handle navigation press for any level
  const handleNavigationPress = useCallback(
    (item: Navigation | SubNavigation, path: string[]) => {
      console.log('handleNavigationPress', item, path);

      handleNavigation(
        item.action?.page?.url || '',
        item.action?.page?.type === 'home' ? '' : item.action?.page?.type || '',
        item.action?.page?.query,
        item.action?.page?.params,
      );
    },
    [handleNavigation],
  );

  // Handle expand/collapse press
  const handleExpandPress = useCallback(
    (path: string[]) => {
      const itemKey = generateItemKey(path);
      setExpandedItems(prev => {
        const newSet = new Set(prev);
        if (newSet.has(itemKey)) {
          newSet.delete(itemKey);
        } else {
          newSet.add(itemKey);
        }
        return newSet;
      });
    },
    [generateItemKey],
  );

  // Recursive function to render navigation items at any level
  const renderNavigationItem = useCallback(
    (item: Navigation | SubNavigation, path: string[], level: number = 0) => {
      const itemKey = generateItemKey(path);
      const isExpanded = expandedItems.has(itemKey);
      const hasSubItems =
        item.sub_navigation?.length && item.sub_navigation?.length > 0;

      // Determine styles based on level
      const itemContainerStyle =
        level === 0 ? styles.itemContainer : styles.nestedItemContainer;
      const itemStyle = level === 0 ? styles.mainItem : styles.nestedItem;
      const itemTextStyle =
        level === 0 ? styles.itemText : styles.nestedItemText;
      const subItemsContainerStyle =
        level === 0 ? styles.subItemsContainer : styles.nestedSubItemsContainer;

      return (
        <View key={itemKey} style={itemContainerStyle}>
          <View style={[itemStyle, isExpanded && styles.mainItemExpanded]}>
            <View style={styles.itemContent}>
              <TouchableOpacity
                style={styles.itemLeft}
                onPress={() => handleNavigationPress(item, path)}
                activeOpacity={0.7}>
                <View style={styles.iconContainer}>
                  {item.image ? (
                    <Image src={item.image} style={styles.icon} />
                  ) : null}
                </View>
                <Text variant="heading" style={itemTextStyle}>
                  {item.display}
                </Text>
              </TouchableOpacity>
              {hasSubItems ? (
                <TouchableOpacity
                  style={[
                    styles.expandIcon,
                    isExpanded && styles.expandIconRotated,
                  ]}
                  onPress={() => handleExpandPress(path)}
                  activeOpacity={0.7}>
                  <Text variant="heading" style={styles.expandIconText}>
                    ▶
                  </Text>
                </TouchableOpacity>
              ) : null}
            </View>
          </View>

          {hasSubItems && isExpanded ? (
            <View style={subItemsContainerStyle}>
              {item.sub_navigation?.map(
                (subItem: SubNavigation, subIndex: number) => {
                  const subPath = [...path, `sub-${subIndex}`];
                  return renderNavigationItem(subItem, subPath, level + 1);
                },
              )}
            </View>
          ) : null}
        </View>
      );
    },
    [
      expandedItems,
      handleNavigationPress,
      handleExpandPress,
      generateItemKey,
      styles.expandIcon,
      styles.expandIconRotated,
      styles.expandIconText,
      styles.icon,
      styles.iconContainer,
      styles.itemContainer,
      styles.itemContent,
      styles.itemLeft,
      styles.itemText,
      styles.mainItem,
      styles.mainItemExpanded,
      styles.subItemsContainer,
      styles.nestedItemContainer,
      styles.nestedItem,
      styles.nestedItemText,
      styles.nestedSubItemsContainer,
    ],
  );

  // Early return if no navigation items
  if (!navigationItems.length) {
    return (
      <View style={styles.container}>
        <View style={styles.emptyState}>
          <Text style={styles.emptyText}>No navigation items available</Text>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={styles.headerLogo}>
          <Image src={logo || ''} />
        </View>
        <TouchableOpacity
          style={styles.closeIcon}
          onPress={() => {
            onClose?.();
          }}>
          <SvgWrapper
            svgSrc={'close_icon'}
            height={30}
            width={30}
            fill={'#000'}
            stroke={'#000'}
          />
        </TouchableOpacity>
      </View>
      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
        bounces={false}>
        <View style={styles.navigationSection}>
          {navigationItems.map((item, index: number) =>
            renderNavigationItem(item, [`main-${index}`], 0),
          )}
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <TouchableOpacity
          onPress={() => handleNavigation?.('/profile/profile-tabs', '')}
          style={styles.footerItem}
          activeOpacity={0.7}>
          <Text style={styles.footerText}>Accounts</Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => handleNavigation?.('/wishlist', '')}
          style={styles.footerItem}
          activeOpacity={0.7}>
          <Text style={styles.footerText}>Wishlist</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

export default CustomDrawerContent;
