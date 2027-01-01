import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Alert,
  Image,
  Platform,
} from 'react-native';
import {
  FASTING_BASE_COLORS,
  toArabicNumber,
  type FastingCategory,
} from '../constants';
import {Colors, textStyles} from '../theme';
import {Images} from '../assets/images';

interface DayCellProps {
  dayNumber: number;
  hijriDay: string;
  fastingIndex: number | null;
  fastingName: FastingCategory | null;
  isSunday: boolean;
  isToday: boolean;
  cellSize: number;
  compact?: boolean;
}

const DayCell: React.FC<DayCellProps> = React.memo(
  ({dayNumber, hijriDay, fastingIndex, fastingName, isSunday, isToday, cellSize, compact}) => {
    const hasFasting = fastingIndex !== null && fastingIndex >= 0;
    const bgColor = hasFasting
      ? FASTING_BASE_COLORS[fastingIndex]
      : compact
        ? 'transparent'
        : Colors.screenBg;
    const textColor = hasFasting
      ? Colors.white
      : isSunday
        ? Colors.sunday
        : Colors.textDark;
    const hijriColor = hasFasting ? Colors.white : Colors.textDark;

    const arabicHijri = hijriDay ? toArabicNumber(parseInt(hijriDay, 10)) : '';

    const dayFontSize = compact ? 12 : 17;
    const hijriFontSize = compact ? 7 : 9;

    const handlePress = () => {
      if (!hasFasting || !fastingName) return;

      let message: string;
      if (fastingName === 'Haram Berpuasa') {
        message = `Tanggal ${dayNumber} diharamkan berpuasa`;
      } else if (fastingName === 'Puasa Ramadhan') {
        message = `Tanggal ${dayNumber} diwajibkan berpuasa Ramadhan`;
      } else {
        message = `Tanggal ${dayNumber} disunnahkan ${fastingName}`;
      }

      Alert.alert('Notifikasi', message, [{text: 'OK'}]);
    };

    const inner = (
      <View
        style={[
          styles.cell,
          {
            width: cellSize - 2,
            height: cellSize - 2,
            backgroundColor: bgColor,
          },
          isToday && styles.todayBorder,
        ]}>
        <Text
          style={[
            textStyles.dayCell,
            {color: textColor, fontSize: dayFontSize},
          ]}
          allowFontScaling={false}>
          {dayNumber}
        </Text>
        {arabicHijri !== '' && (
          <Text
            style={[
              textStyles.hijri,
              {color: hijriColor, fontSize: hijriFontSize},
            ]}
            allowFontScaling={false}>
            {arabicHijri}
          </Text>
        )}
        {hasFasting && (
          <Image
            source={Images.cover}
            style={styles.coverImg}
            resizeMode="stretch"
          />
        )}
      </View>
    );

    if (hasFasting) {
      return (
        <TouchableOpacity
          activeOpacity={0.7}
          onPress={handlePress}
          style={{margin: 1}}>
          {inner}
        </TouchableOpacity>
      );
    }

    return <View style={{margin: 1}}>{inner}</View>;
  },
);

const styles = StyleSheet.create({
  cell: {
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 2,
    overflow: 'hidden',
  },
  coverImg: {
    ...StyleSheet.absoluteFillObject,
    width: '100%',
    height: '100%',
    opacity: Platform.OS === 'android' ? 0.35 : 0.5,
  },
  todayBorder: {
    borderWidth: 2,
    borderColor: 'rgba(0,0,0,0.3)',
    borderRadius: 6,
  },
});

export default DayCell;
