import {Platform, StyleSheet} from 'react-native';

export const Colors = {
  screenBg: '#f1f2f4',
  textDark: '#212429',
  textMuted: '#454744',
  yearNote: '#bdbfc6',
  toolbarBg: '#f2f2f2',
  toolbarBorder: '#454744',
  disclaimerBg: '#454744',
  disclaimerText: '#e4e4e4',
  rowDivider: '#e4e4e4',
  sunday: '#ed1e22',
  overlay: 'rgba(0,0,0,0.9)',
  white: '#ffffff',
  infoCard: '#eb653f',
  rateCoral: '#f58a78',
};

export const Fonts = {
  latoBlack: Platform.select({ios: 'Lato-Black', android: 'Lato-Black'}) ?? 'System',
  latoMedium: Platform.select({ios: 'Lato-Medium', android: 'Lato-Medium'}) ?? 'System',
  openSans: Platform.select({ios: 'OpenSans', android: 'OpenSans-Regular'}) ?? 'System',
  openSansBold: Platform.select({ios: 'OpenSans-Bold', android: 'OpenSans-Bold'}) ?? 'System',
  openSansItalic: Platform.select({
    ios: 'OpenSans-Italic',
    android: 'OpenSans-Italic',
  }) ?? 'System',
  lobster: Platform.select({ios: 'Lobster', android: 'Lobster'}) ?? 'System',
};

export const textStyles = StyleSheet.create({
  monthTitle: {
    fontFamily: Fonts.latoBlack,
    fontWeight: Platform.OS === 'ios' ? '400' : '700',
    letterSpacing: 2.8,
  },
  monthSubtitle: {
    fontFamily: Fonts.latoMedium,
    fontWeight: Platform.OS === 'ios' ? '400' : '500',
  },
  dayHeader: {
    fontFamily: Fonts.openSansBold,
    fontWeight: Platform.OS === 'ios' ? '400' : '700',
  },
  dayCell: {
    fontFamily: Fonts.openSansBold,
    fontWeight: Platform.OS === 'ios' ? '400' : '700',
  },
  hijri: {
    fontFamily: Fonts.openSans,
    fontWeight: '400',
  },
  yearNote: {
    fontFamily: Fonts.latoMedium,
    fontWeight: Platform.OS === 'ios' ? '400' : '500',
  },
  legendTitle: {
    fontFamily: Fonts.openSansBold,
    fontWeight: Platform.OS === 'ios' ? '400' : '700',
  },
  legendBody: {
    fontFamily: Fonts.openSans,
    fontWeight: '400',
  },
  disclaimer: {
    fontFamily: Fonts.openSansItalic,
    fontWeight: Platform.OS === 'ios' ? '400' : '400',
  },
});
