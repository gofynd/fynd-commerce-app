export const PLATFORM = {
  IOS: 'ios',
  ANDROID: 'android',
};

interface iKeyboardBehavior {
  [key: string]: 'padding' | 'height' | 'position' | undefined;
}
export const KEYBOARD_BEHAVIOR: iKeyboardBehavior = {
  PADDING: 'padding',
  HEIGHT: 'height',
  POSITION: 'position',
};
