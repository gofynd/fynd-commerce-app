import React, { useMemo } from 'react';
import { View, Image, StyleSheet, useWindowDimensions } from 'react-native';

/**
 * A container that optionally displays a banner alongside content.
 *
 * Props:
 * - bannerAlignment: 'no_banner' | 'left_banner' | 'right_banner'
 * - bannerImage: URL string for the banner image
 * - children: content to render in the container
 */
export default function AuthContainer({
  bannerAlignment = 'no_banner',
  bannerImage = '',
  children,
}) {
  const { width } = useWindowDimensions();
  const isBanner = useMemo(
    () => bannerAlignment !== 'no_banner' && !!bannerImage && width >= 600,
    [bannerAlignment, bannerImage, width]
  );

  const isRight = bannerAlignment === 'right_banner';

  return (
    <View style={styles.wrapper}>
      <View
        style={[
          styles.card,
          isRight && isBanner && styles.cardReverse,
        ]}
      >
        {isBanner && (
          <View style={styles.bannerWrapper}>
            <Image
              source={{ uri: bannerImage }}
              style={styles.bannerImg}
              resizeMode="contain"
            />
          </View>
        )}
        <View style={styles.content}>
          {children}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 40,
  },
  card: {
    flexDirection: 'row',
    width: '100%',
    maxWidth: 1440,
  },
  cardReverse: {
    flexDirection: 'row-reverse',
  },
  bannerWrapper: {
    flex: 1,
    borderRightWidth: 1,
    borderRightColor: '#CECECE',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 16,
  },
  bannerImg: {
    width: '100%',
    height: undefined,
    aspectRatio: 1,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    padding: 16,
  },
});
