import React from 'react';
import {View, Dimensions, ViewStyle, TextStyle} from 'react-native';
import getHeroImageStyles from './hero-image.styles';
import Image from '../../components/ui/image/image';
import {Button, Text} from '../../components/ui';
import {useNavigate} from '../../shared/hooks/use-navigate';
import Hotspot from '../../components/common/product-hotspot/product-hotspot';
import {useThemedStyles} from '../../shared/hooks/use-themed-styles';
import {HeroImageSectionBlock, HeroImageSectionProps} from './hero-image.type';

export function HeroImageSection({props, blocks}: HeroImageSectionProps) {
  const {
    button_link,
    button_text,
    description,
    heading,
    invert_button_color,
    mobile_banner,
    overlay_option,
    padding_bottom,
    padding_top,
    text_alignment_desktop,
    text_alignment_mobile,
    text_placement_desktop,
    text_placement_mobile,
  } = props;
  const {navigateToWeb} = useNavigate();

  const windowWidth = Dimensions.get('window').width;
  const isMobile = windowWidth <= 540;
  const styles = useThemedStyles(getHeroImageStyles);

  const bannerImage = mobile_banner?.value;

  const paddingStyle: ViewStyle = {
    paddingTop: parseInt(padding_top?.value, 10) ?? 0,
    paddingBottom: parseInt(padding_bottom?.value, 10) ?? 16,
  };

  const onPressButton = () => {
    if (button_link?.value) {
      navigateToWeb(button_link?.value);
    }
  };

  const resolveAlignment = (alignment: string) => {
    switch (alignment) {
      case 'left':
        return 'flex-start';
      case 'center':
        return 'center';
      case 'right':
        return 'flex-end';
      default:
        return 'center';
    }
  };

  const hotspots = blocks.filter(
    (block: HeroImageSectionBlock) => block.type === 'hotspot_mobile',
  );

  const getOverlayPositionStyles = () => {
    const VERTICAL_SPACING = {
      mobile: 16,
      tablet: 24,
      desktop: 64,
    };

    const HORIZONTAL_SPACING = {
      tablet: 28,
      desktop: 40,
    };

    const buildStyle = (
      placement: string,
      alignment: string,
      viewType: string,
    ) => {
      const style = {
        justifyContent: resolveAlignment(alignment),
        alignItems: resolveAlignment(alignment),
        position: 'absolute',
      } as ViewStyle;

      const vertical =
        VERTICAL_SPACING[viewType as keyof typeof VERTICAL_SPACING];
      const horizontal =
        HORIZONTAL_SPACING[viewType as keyof typeof HORIZONTAL_SPACING] ?? 0;

      switch (placement) {
        case 'top_start':
          style.top = vertical;
          style.left = horizontal;
          break;
        case 'top_center':
          style.top = vertical;
          style.left = '50%';
          style.transform = [{translateX: -0.5}];
          break;
        case 'top_end':
          style.top = vertical;
          style.right = horizontal;
          break;
        case 'center_start':
          style.top = '50%';
          style.left = horizontal;
          style.transform = [{translateY: -0.5}];
          break;
        case 'center_center':
          style.top = '50%';
          style.left = '50%';
          style.transform = [{translateX: -0.5}, {translateY: -0.5}];
          break;
        case 'center_end':
          style.top = '50%';
          style.right = horizontal;
          style.transform = [{translateY: -0.5}];
          break;
        case 'bottom_start':
          style.bottom = vertical;
          style.left = horizontal;
          break;
        case 'bottom_center':
          style.bottom = vertical;
          style.left = '50%';
          style.transform = [{translateX: -0.5}];
          break;
        case 'bottom_end':
          style.bottom = vertical;
          style.right = horizontal;
          break;
      }

      return style;
    };

    const mobile = buildStyle(
      text_placement_mobile?.value,
      text_alignment_mobile?.value,
      'mobile',
    );

    const desktop = buildStyle(
      text_placement_desktop?.value,
      text_alignment_desktop?.value,
      'desktop',
    );

    return {mobile, desktop};
  };

  return (
    <View style={[styles.container, paddingStyle]}>
      <View style={styles.bannerImage}>
        <View
          style={[
            styles.overlay,
            overlay_option?.value === 'black_overlay'
              ? styles.overlayDark
              : styles.overlayLight,
          ]}
        />
        <Image
          src={bannerImage}
          fallbackImage={require('../../assets/images/hero-image.png')}
        />
        <View style={[styles.overlayItems, getOverlayPositionStyles()?.mobile]}>
          {heading?.value && (
            <Text
              variant="heading"
              fontWeight="bold"
              style={{
                textAlign:
                  text_alignment_mobile?.value as TextStyle['textAlign'],
              }}>
              {heading.value}
            </Text>
          )}
          {description?.value && (
            <Text
              style={{
                textAlign:
                  text_alignment_mobile?.value as TextStyle['textAlign'],
              }}
              variant="body">
              {description.value}
            </Text>
          )}
          {button_text?.value && (
            <Button
              title={button_text.value}
              style={styles.button}
              variant={invert_button_color?.value ? 'secondary' : 'primary'}
              // size="half"
              onPress={onPressButton}
            />
          )}
        </View>
        {hotspots.map((hs: HeroImageSectionBlock, idx: number) => (
          <Hotspot
            key={idx}
            hotspot={hs}
            isMobile={isMobile}
            product={{
              hotspot_description: hs.props.hotspot_header.value,
              media: [
                {
                  type: 'image',
                  url: hs.props.hotspot_image.value,
                },
              ],
              name: hs.props.hotspot_description.value,
            }}
            hotspot_link_text={hs.props.hotspot_link_text.value}
            redirect_link={hs.props.redirect_link.value}
            aspectRatio={1}
            pointer_type={hs.props.pointer_type.value}
            edit_visible={hs.props.edit_visible.value}
            box_width={hs.props.box_width.value}
            box_height={hs.props.box_height.value}
          />
        ))}
      </View>
    </View>
  );
}
