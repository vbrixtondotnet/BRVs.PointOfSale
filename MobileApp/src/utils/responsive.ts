import {useWindowDimensions} from 'react-native';

export const TABLET_BREAKPOINT = 768;

export function useResponsive() {
  const {width, height} = useWindowDimensions();
  const isTablet = width >= TABLET_BREAKPOINT;
  const isLandscape = width > height;

  return {
    width,
    height,
    isTablet,
    isLandscape,
    spacing: isTablet ? 24 : 16,
    touchTarget: isTablet ? 64 : 48,
    fontSize: {
      small: isTablet ? 16 : 14,
      body: isTablet ? 18 : 16,
      title: isTablet ? 28 : 22,
      headline: isTablet ? 36 : 28,
    },
    gridColumns: isTablet ? (isLandscape ? 3 : 2) : 1,
  };
}
