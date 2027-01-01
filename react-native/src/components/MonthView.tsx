import React, {useMemo} from 'react';
import {View, Text, StyleSheet, Dimensions} from 'react-native';
import DayCell from './DayCell';
import {
  getMonthsMapping,
  getHijriDay,
  computeFastingForDay,
  MONTHS_BASE_COLOR,
  MONTHS_NAME,
  DAYS_SHORT,
  CURRENT_YEAR,
  YEARS_HIJRIYAH,
  type FastDateEntry,
  DAYS_NAME,
} from '../constants';
import {Colors, textStyles} from '../theme';

interface MonthViewProps {
  monthIndex: number;
  compact?: boolean;
  containerWidth?: number;
  onFastDatesCollected?: (entries: FastDateEntry[]) => void;
}

const MonthView: React.FC<MonthViewProps> = React.memo(
  ({monthIndex, compact, containerWidth, onFastDatesCollected}) => {
    const monthName = MONTHS_NAME[monthIndex];
    const mapping = getMonthsMapping();
    const monthData = mapping[monthName];
    const color = compact
      ? MONTHS_BASE_COLOR[monthIndex % 4]
      : MONTHS_BASE_COLOR[monthIndex];

    const today = new Date();
    const isCurrentMonth =
      today.getFullYear() === CURRENT_YEAR &&
      today.getMonth() === monthIndex;
    const currentDay = isCurrentMonth ? today.getDate() : -1;

    const baseWidth = containerWidth ?? Dimensions.get('window').width;
    const gridPadding = compact ? 6 : 20;
    const cellSize = Math.floor((baseWidth - gridPadding) / 7);

    const {cells, fastEntries} = useMemo(() => {
      const result: React.ReactElement[] = [];
      const entries: FastDateEntry[] = [];
      const {left, length} = monthData;

      for (let i = 0; i < left; i++) {
        result.push(
          <View
            key={`empty-${i}`}
            style={{width: cellSize, height: cellSize}}
          />,
        );
      }

      for (let dayNum = 1; dayNum <= length; dayNum++) {
        const idx = left + dayNum - 1;
        const isSunday = idx % 7 === 0;
        const hijriDay = getHijriDay(monthName, dayNum);
        const fasting = computeFastingForDay(monthName, dayNum, left);

        if (fasting) {
          const dayIndex = (dayNum + left - 1) % 7;
          entries.push({
            fastingName: fasting.fastingName,
            day: dayNum,
            dayName: DAYS_NAME[dayIndex],
            month: monthIndex + 1,
            monthName,
          });
        }

        result.push(
          <DayCell
            key={`day-${dayNum}`}
            dayNumber={dayNum}
            hijriDay={hijriDay}
            fastingIndex={fasting?.fastingIndex ?? null}
            fastingName={fasting?.fastingName ?? null}
            isSunday={isSunday}
            isToday={dayNum === currentDay}
            cellSize={cellSize}
            compact={compact}
          />,
        );
      }

      return {cells: result, fastEntries: entries};
    }, [monthData, monthName, currentDay, monthIndex, cellSize, compact]);

    React.useEffect(() => {
      if (onFastDatesCollected && fastEntries.length > 0) {
        onFastDatesCollected(fastEntries);
      }
    }, [fastEntries, onFastDatesCollected]);

    const inames = monthData.iname;
    const subtitle =
      inames.length > 1 ? `${inames[0]} - ${inames[1]}` : inames[0];

    const titleSize = compact ? 22 : 42;
    const subtitleSize = compact ? 10 : 13;
    const headerHeight = compact ? 26 : 38;
    const headerFontSize = compact ? 12 : 16;

    return (
      <View
        style={[
          styles.container,
          compact && styles.containerCompact,
        ]}>
        <Text
          style={[
            textStyles.monthTitle,
            styles.monthTitle,
            {color, fontSize: titleSize},
          ]}
          numberOfLines={1}
          allowFontScaling={false}>
          {monthName}
        </Text>
        <Text
          style={[
            textStyles.monthSubtitle,
            styles.monthSubtitle,
            {color, fontSize: subtitleSize},
            compact && {marginBottom: 6},
          ]}
          numberOfLines={compact ? 1 : 2}
          allowFontScaling={false}>
          {subtitle}
        </Text>

        <View style={[styles.dayHeader, {backgroundColor: color}]}>
          {DAYS_SHORT.map((d, i) => (
            <View key={i} style={{width: cellSize, height: headerHeight}}>
              <Text
                style={[
                  textStyles.dayHeader,
                  styles.dayHeaderText,
                  {lineHeight: headerHeight, fontSize: headerFontSize},
                ]}
                allowFontScaling={false}>
                {d}
              </Text>
            </View>
          ))}
        </View>

        <View style={styles.grid}>{cells}</View>

        {!compact && (
          <Text
            style={[textStyles.yearNote, styles.yearNote]}
            allowFontScaling={false}>
            {CURRENT_YEAR} Masehi{'\n'}
            {YEARS_HIJRIYAH[0]} - {YEARS_HIJRIYAH[1]} Hijriyah
          </Text>
        )}
      </View>
    );
  },
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    paddingTop: 8,
    paddingHorizontal: 10,
  },
  containerCompact: {
    paddingTop: 4,
    paddingHorizontal: 3,
  },
  monthTitle: {
    textAlign: 'center',
  },
  monthSubtitle: {
    textAlign: 'center',
    marginTop: 2,
    marginBottom: 10,
  },
  dayHeader: {
    flexDirection: 'row',
    borderRadius: 4,
    overflow: 'hidden',
  },
  dayHeaderText: {
    color: Colors.white,
    textAlign: 'center',
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: 4,
  },
  yearNote: {
    marginTop: 14,
    fontSize: 12,
    color: Colors.textMuted,
    textAlign: 'center',
    lineHeight: 18,
  },
});

export default MonthView;
