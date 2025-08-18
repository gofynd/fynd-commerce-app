import {useMemo} from 'react';
import {CustomTheme} from '../../app/types/theme.type';
import {useCustomTheme} from './use-custom-theme';

export const useThemedStyles = <T,>(
  createStyles: (theme: CustomTheme) => T,
): T => {
  const theme = useCustomTheme();

  return useMemo(() => createStyles(theme), [createStyles, theme]);
};
