import React from 'react';
import {
  View,
  Text,
  Modal,
  Pressable,
  StyleSheet,
  ScrollView,
  Image,
  Dimensions,
} from 'react-native';
import {FASTING_TOOLBAR_COLORS} from '../constants';
import {Colors, textStyles} from '../theme';
import {Images} from '../assets/images';

interface FastingLegendModalProps {
  visible: boolean;
  onClose: () => void;
}

const LEGEND_ROWS: {
  title: string;
  lines: string[];
  color: string;
}[] = [
  {
    title: 'Puasa Senin Kamis',
    lines: ['Puasa yang dilaksanakan hari Senin', 'dan Kamis'],
    color: FASTING_TOOLBAR_COLORS[0],
  },
  {
    title: 'Puasa Ayyamul Bidh',
    lines: [
      'Puasa 3 hari setiap pertengahan',
      'bulan Hijriyah (13, 14, 15)',
    ],
    color: FASTING_TOOLBAR_COLORS[1],
  },
  {
    title: 'Puasa Ramadhan *',
    lines: [
      'Puasa Wajib yang dilaksanakan umat',
      'islam pada bulan Ramadhan*',
    ],
    color: FASTING_TOOLBAR_COLORS[2],
  },
  {
    title: 'Haram Berpuasa',
    lines: [
      'Idul Fitri, Idul Adha, dan hari Tasyrik',
      '(11, 12, 13 Dzulhijjah)',
    ],
    color: FASTING_TOOLBAR_COLORS[3],
  },
  {
    title: 'Puasa Arafah *',
    lines: [
      'Puasa sunnah 9 Dzulhijjah',
      '(bagi yang tidak berhaji)',
    ],
    color: FASTING_TOOLBAR_COLORS[4],
  },
  {
    title: "Puasa Asyura & Tasu'a",
    lines: [
      'Puasa sunnah 10 Muharram dan',
      'lebih baik ditambah 9 Muharram',
    ],
    color: FASTING_TOOLBAR_COLORS[5],
  },
];

const DISCLAIMER =
  '(*) Keputusan 1 Ramadhan, 1 Syawal dan 1 Dzulhijjah bisa berubah menunggu hasil sidang isbat pemerintah RI';

const FastingLegendModal: React.FC<FastingLegendModalProps> = ({
  visible,
  onClose,
}) => {
  const maxH = Dimensions.get('window').height * 0.88;

  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      onRequestClose={onClose}>
      <View style={styles.root}>
        <Pressable style={styles.backdrop} onPress={onClose} />
        <View style={[styles.sheet, {maxHeight: maxH}]}>
          <Pressable
            style={styles.pullRow}
            onPress={onClose}
            hitSlop={{top: 8, bottom: 8}}>
            <Image
              source={Images.pull}
              style={styles.pullImg}
              resizeMode="contain"
            />
          </Pressable>

          <ScrollView
            style={styles.scroll}
            contentContainerStyle={styles.scrollContent}
            showsVerticalScrollIndicator={false}
            bounces>
            <View style={styles.disclaimerBar}>
              <Text style={[textStyles.disclaimer, styles.disclaimerText]}>
                {DISCLAIMER}
              </Text>
            </View>

            {LEGEND_ROWS.map((row, index) => (
              <View key={row.title} style={styles.row}>
                {index > 0 && <View style={styles.rowTopRule} />}
                <View style={styles.rowInner}>
                  <View style={[styles.swatch, {backgroundColor: row.color}]}>
                    <Image
                      source={Images.motif}
                      style={styles.motif}
                      resizeMode="contain"
                    />
                  </View>
                  <View style={styles.rowTextCol}>
                    <Text
                      style={[
                        textStyles.legendTitle,
                        styles.legendTitle,
                        {color: row.color},
                      ]}>
                      {row.title}
                    </Text>
                    {row.lines.map((line, li) => (
                      <Text
                        key={li}
                        style={[textStyles.legendBody, styles.legendBody]}>
                        {line}
                      </Text>
                    ))}
                  </View>
                </View>
              </View>
            ))}

            <View style={styles.footer}>
              <View style={styles.footerRule} />
              <Text style={[textStyles.legendTitle, styles.footerTitle]}>
                Puasa Sunnah Lainnya :
              </Text>
              <Text style={[textStyles.legendBody, styles.footerLine]}>
                Puasa di bulan Sya'ban, Puasa di awal Dzulhijjah,
              </Text>
              <Text style={[textStyles.legendBody, styles.footerLine]}>
                Puasa Daud, & Puasa 6 hari di bulan Syawal
              </Text>
            </View>
          </ScrollView>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  root: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  backdrop: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: Colors.overlay,
  },
  sheet: {
    backgroundColor: Colors.toolbarBg,
    borderTopLeftRadius: 10,
    borderTopRightRadius: 10,
    overflow: 'hidden',
  },
  pullRow: {
    backgroundColor: Colors.white,
    alignItems: 'center',
    paddingVertical: 6,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: Colors.rowDivider,
  },
  pullImg: {
    width: 107,
    height: 36,
  },
  scroll: {
    flexGrow: 0,
  },
  scrollContent: {
    paddingBottom: 28,
  },
  disclaimerBar: {
    backgroundColor: Colors.disclaimerBg,
    paddingHorizontal: 10,
    paddingVertical: 10,
    minHeight: 44,
    justifyContent: 'center',
  },
  disclaimerText: {
    color: Colors.disclaimerText,
    fontSize: 11,
    textAlign: 'center',
    lineHeight: 16,
  },
  row: {
    backgroundColor: 'transparent',
  },
  rowTopRule: {
    height: 1,
    backgroundColor: Colors.rowDivider,
    marginLeft: 0,
  },
  rowInner: {
    flexDirection: 'row',
    paddingVertical: 10,
    paddingHorizontal: 12,
    minHeight: 60,
  },
  swatch: {
    width: 40,
    height: 40,
    borderRadius: 4,
    marginRight: 12,
    marginTop: 2,
    overflow: 'hidden',
    justifyContent: 'center',
    alignItems: 'center',
  },
  motif: {
    width: 36,
    height: 36,
    opacity: 0.85,
  },
  rowTextCol: {
    flex: 1,
    justifyContent: 'center',
  },
  legendTitle: {
    fontSize: 15,
    marginBottom: 2,
  },
  legendBody: {
    fontSize: 12,
    color: Colors.textDark,
    lineHeight: 18,
  },
  footer: {
    backgroundColor: Colors.white,
    paddingTop: 4,
    paddingBottom: 12,
    paddingHorizontal: 8,
  },
  footerRule: {
    height: 1,
    backgroundColor: Colors.rowDivider,
    marginBottom: 8,
  },
  footerTitle: {
    fontSize: 15,
    color: Colors.textDark,
    textAlign: 'center',
    marginBottom: 4,
  },
  footerLine: {
    fontSize: 12,
    color: Colors.textDark,
    textAlign: 'center',
    lineHeight: 18,
  },
});

export default FastingLegendModal;
