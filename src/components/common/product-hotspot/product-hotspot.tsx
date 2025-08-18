import React, {useRef} from 'react';
import {View, TouchableOpacity, ViewStyle} from 'react-native';
import {Text, Image} from '../../ui';
import {
  Menu,
  MenuTrigger,
  MenuOptions,
  renderers,
} from 'react-native-popup-menu';

import {useFpi} from '../../../shared/hooks/use-fpi';
import {currencyFormat, formatLocale} from '../../../shared/utils/helper';
import {useSelector} from 'react-redux';
import {getProductHotspotStyles} from './product-hotspot.style';
import SvgWrapper from '../../ui/svg-wrapper/Svg-wrapper';
import {useThemedStyles} from '../../../shared/hooks/use-themed-styles';
import {useNavigate} from '../../../shared/hooks/use-navigate';
import {useCustomTheme} from '../../../shared/hooks/use-custom-theme';

interface Product {
  slug?: string;
  media?: Array<{type: string; url: string}>;
  brand?: {name?: string};
  hotspot_description?: string;
  name?: string;
  sizes?: {
    price?: {
      effective?: {min?: number; currency_symbol?: string};
    };
  };
}

interface HotspotProps {
  product?: Product;
  hotspot: {
    props: {
      x_position: {value: number};
      y_position: {value: number};
    };
  };
  isMobile: boolean;
  hotspot_link_text?: string;
  redirect_link?: string;
  aspectRatio?: number;
  pointer_type?: string;
  edit_visible?: boolean;
  box_width?: number;
  box_height?: number;
}

interface I18nDetails {
  language?: {locale?: string};
  countryCode?: string;
}

const Hotspot: React.FC<HotspotProps> = ({
  product,
  hotspot,
  isMobile: _isMobile,
  hotspot_link_text = '',
  redirect_link = '',
  aspectRatio = 1,
  pointer_type,
  edit_visible,
  box_width,
  box_height,
}) => {
  const {color} = useCustomTheme();
  const styles = useThemedStyles(getProductHotspotStyles);
  const {fpi} = useFpi();
  const i18n = useSelector(fpi.getters.i18N_DETAILS) as I18nDetails;
  const locale = i18n?.language?.locale || 'en';
  const countryCode = i18n?.countryCode || '';
  const {navigateToWeb} = useNavigate();
  const hotspotRef = useRef<View>(null);
  const menuRef = useRef<Menu>(null);

  const getProductImage = React.useMemo(
    () => product?.media?.find(m => m.type === 'image')?.url || '',
    [product],
  );

  const redirectURL = product?.slug
    ? `/product/${product.slug}`
    : redirect_link;

  const hotspotStyle = React.useMemo(() => {
    const xpos = hotspot.props.x_position.value;
    const ypos = hotspot.props.y_position.value;
    const style: ViewStyle = {position: 'absolute'};

    // horizontal
    if (xpos < 50) {
      style.left = `${xpos}%`;
    } else if (xpos === 50) {
      style.left = '50%';
      style.transform = [{translateX: '-50%'}];
    } else {
      style.right = `${100 - xpos}%`;
    }

    // vertical
    if (ypos < 50) {
      style.top = `${ypos}%`;
    } else if (ypos === 50) {
      style.top = '50%';
      style.transform = Array.isArray(style.transform)
        ? [...style.transform, {translateY: '-50%'}]
        : [{translateY: '-50%'}];
    } else {
      style.bottom = `${100 - ypos}%`;
    }
    style.zIndex = 15;
    style.width = 32;
    style.height = 32;

    return style;
  }, [hotspot]);

  const getBoxPointerStyle = React.useMemo(() => {
    const xpos = hotspot.props.x_position.value;
    const ypos = hotspot.props.y_position.value;

    const boxWidth = box_width || 0;
    const boxHeight = box_height || 0;

    // Calculate percentage offsets to center the box at (xpos, ypos)
    // We need to offset by half the box dimensions to center it
    let leftPercent = xpos - boxWidth / 2;
    let topPercent = ypos - boxHeight / 2;

    // Ensure the box stays within container bounds (0-100%)
    // Clamp left position to keep box visible
    if (leftPercent < 0) {
      leftPercent = 0;
    } else if (leftPercent + boxWidth > 100) {
      leftPercent = 100 - boxWidth;
    }

    // Clamp top position to keep box visible
    if (topPercent < 0) {
      topPercent = 0;
    } else if (topPercent + boxHeight > 100) {
      topPercent = 100 - boxHeight;
    }

    const style: ViewStyle = {
      position: 'absolute',
      width: `${Math.max(boxWidth, 1)}%`, // Ensure minimum 1% width
      height: `${Math.max(boxHeight, 1)}%`, // Ensure minimum 1% height
      backgroundColor: edit_visible
        ? color.errorBackground + '90'
        : 'transparent',
      left: `${leftPercent}%`,
      top: `${topPercent}%`,
      minWidth: 20, // Minimum 20px for touchability
      minHeight: 20, // Minimum 20px for touchability
      zIndex: 1000, // Ensure it's above other elements
      elevation: 1000, // For Android
    };

    return style;
  }, [
    hotspot.props.x_position.value,
    hotspot.props.y_position.value,
    box_width,
    box_height,
    edit_visible,
    color.errorBackground,
  ]);

  const handleRedirect = (url: string) => {
    if (url) {
      menuRef.current?.close();
      navigateToWeb(url);
    }
  };

  if (pointer_type === 'box') {
    return (
      <TouchableOpacity
        testID="hotspot-box-pointer"
        style={getBoxPointerStyle}
        onPress={() => handleRedirect(redirectURL)}
        activeOpacity={0.7}
        hitSlop={{top: 20, bottom: 20, left: 20, right: 20}}
      />
    );
  }

  return (
    <View style={hotspotStyle}>
      {product ? (
        <Menu
          ref={menuRef}
          rendererProps={{placement: 'bottom'}}
          renderer={renderers.Popover}>
          <MenuTrigger testID="hotspot-trigger">
            <SvgWrapper svgSrc="hotspot" />
          </MenuTrigger>
          <MenuOptions>
            <TouchableOpacity
              onPress={() => handleRedirect(redirectURL)}
              style={styles.popupContainer}>
              <View style={styles.imageContainer}>
                <Image src={getProductImage} aspectRatio={aspectRatio} />
              </View>
              <View style={styles.productMeta}>
                <View style={styles.productInfo}>
                  {(product.brand?.name || product.hotspot_description) && (
                    <Text variant="heading" style={styles.productBrand}>
                      {product.brand?.name || product.hotspot_description}
                    </Text>
                  )}
                  {product.name && (
                    <Text variant="body" style={styles.productName}>
                      {product.name}
                    </Text>
                  )}
                  {product.sizes?.price?.effective?.min != null && (
                    <Text variant="body" style={styles.productPrice}>
                      {currencyFormat(
                        product.sizes.price.effective.min,
                        product.sizes.price.effective.currency_symbol!,
                        formatLocale(locale, countryCode, true),
                      )}
                    </Text>
                  )}
                  {hotspot_link_text.length > 0 && (
                    <TouchableOpacity
                      onPress={() => handleRedirect(hotspot_link_text)}>
                      <Text
                        variant="body"
                        style={[styles.productPrice, styles.linkText]}>
                        {hotspot_link_text}
                      </Text>
                    </TouchableOpacity>
                  )}
                </View>

                {!!redirectURL && (
                  <SvgWrapper style={styles.arrowIcon} svgSrc="right_arrow" />
                )}
              </View>
            </TouchableOpacity>
          </MenuOptions>
        </Menu>
      ) : (
        <TouchableOpacity ref={hotspotRef} activeOpacity={0.8}>
          <SvgWrapper svgSrc="hotspot" />
        </TouchableOpacity>
      )}
    </View>
  );
};

export default Hotspot;
