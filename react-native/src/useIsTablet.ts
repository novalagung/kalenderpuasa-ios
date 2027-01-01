import {Dimensions, Platform} from 'react-native';

const MIN_TABLET_WIDTH = 600;

export function isTablet(): boolean {
  const {width, height} = Dimensions.get('window');
  const shortest = Math.min(width, height);
  return shortest >= MIN_TABLET_WIDTH;
}
