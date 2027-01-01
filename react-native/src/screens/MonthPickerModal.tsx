import React from 'react';
import {
  View,
  Text,
  Modal,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
  Pressable,
} from 'react-native';
import {MONTHS_NAME, MONTHS_BASE_COLOR} from '../constants';
import {Colors, textStyles} from '../theme';

interface MonthPickerModalProps {
  visible: boolean;
  onClose: () => void;
  onSelectMonth: (index: number) => void;
}

const MonthPickerModal: React.FC<MonthPickerModalProps> = ({
  visible,
  onClose,
  onSelectMonth,
}) => {
  const {width} = Dimensions.get('window');
  const btnWidth = (width - 56) / 3;
  const gap = 8;

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}>
      <View style={styles.root}>
        <Pressable style={styles.backdrop} onPress={onClose} />
        <View style={[styles.container, {width: width - 32}]}>
          <Text style={[textStyles.monthTitle, styles.title]}>Pilih Bulan</Text>
          <View style={styles.grid}>
            {MONTHS_NAME.map((month, i) => (
              <TouchableOpacity
                key={month}
                style={[
                  styles.monthButton,
                  {
                    width: btnWidth,
                    marginHorizontal: gap / 2,
                    marginBottom: gap,
                    backgroundColor: MONTHS_BASE_COLOR[i],
                  },
                ]}
                onPress={() => onSelectMonth(i)}
                activeOpacity={0.85}>
                <Text style={[textStyles.legendTitle, styles.monthText]}>
                  {month}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  root: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  backdrop: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.6)',
  },
  container: {
    backgroundColor: Colors.white,
    borderRadius: 12,
    padding: 18,
    zIndex: 1,
  },
  title: {
    fontSize: 20,
    textAlign: 'center',
    marginBottom: 14,
    color: Colors.textMuted,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    marginHorizontal: -4,
  },
  monthButton: {
    paddingVertical: 13,
    borderRadius: 8,
    alignItems: 'center',
  },
  monthText: {
    color: Colors.white,
    fontSize: 11,
    letterSpacing: 0.5,
  },
});

export default MonthPickerModal;
