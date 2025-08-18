import React, {useMemo} from 'react';
import {useWindowDimensions, View} from 'react-native';
import {authContainerStyles} from './auth-container.style';
import {AuthContainerProps} from './auth-container.type';
import useGetLogo from '../../../shared/hooks/use-get-logo';
import {Image} from '../../ui';
import {useThemedStyles} from '../../../shared/hooks/use-themed-styles';

/**
 * A container that optionally displays a banner alongside content.
 *
 * Displays a banner image on the left or right if bannerAlignment is set and bannerImage is provided,
 * and only on screens wider than 600px. Otherwise, renders only the content.
 */
export default function AuthContainer({children}: AuthContainerProps) {
  const {width} = useWindowDimensions();
  const styles = useThemedStyles(authContainerStyles);
  const {
    logo: {
      desktop: {url: bannerImage},
    },
    bannerAlignment,
  } = useGetLogo();

  // Show banner only if alignment is not 'no_banner', image is provided, and screen is wide enough
  const isBanner = useMemo(
    () => bannerAlignment !== 'no_banner' && !!bannerImage && width >= 1500,
    [bannerAlignment, bannerImage, width],
  );

  // Determines if the banner should be on the right
  const isRight = bannerAlignment === 'right_banner';

  return (
    <View style={styles.wrapper}>
      <View style={[styles.card, isRight && isBanner && styles.cardReverse]}>
        {isBanner && (
          <View style={styles.bannerWrapper}>
            <Image src={bannerImage ?? ''} containerStyle={styles.bannerImg} />
          </View>
        )}
        <View style={styles.content}>{children}</View>
      </View>
    </View>
  );
}
