import {Dimensions, PixelRatio} from 'react-native';

const {width, height} = Dimensions.get('window');

export const BASE_DIMENSIONS =
  Dimensions.get('screen').width > 768
    ? {
        width: 1024,
        height: 600,
      }
    : {
        width: 375,
        height: 812,
      };

export {width, height};

const scale = width / BASE_DIMENSIONS.width;

const normalize = (size: number) => Math.round(scale * size);

const guidelineBaseWidth = BASE_DIMENSIONS.width;
const guidelineBaseHeight = BASE_DIMENSIONS.height;

const normalizedWidth = (size: number) => (width / guidelineBaseWidth) * size;
const normalizedHeight = (size: number) =>
  (height / guidelineBaseHeight) * size;

const normalScale = (size: number) => normalizedWidth(size);
const verticalScale = (size: number) => normalizedHeight(size);
const moderateScale = (size: number, factor = 0.5) =>
  size + (normalScale(size) - size) * factor;
const lineHeightScale = (fontSize: number, factor = 1.2) =>
  Math.ceil(normalizedHeight(fontSize * factor));

function fontScale(size: number) {
  return PixelRatio.roundToNearestPixel(size * scale);
}

export {
  normalScale,
  verticalScale,
  moderateScale,
  lineHeightScale,
  normalize,
  fontScale,
};
