import React, {useCallback, useEffect, useRef, useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  Alert,
  Dimensions,
  StatusBar,
  Platform,
  Image,
} from 'react-native';
import PagerView from 'react-native-pager-view';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import MonthView from '../components/MonthView';
import MonthPickerModal from './MonthPickerModal';
import FastingLegendModal from './FastingLegendModal';
import InfoModal from './InfoModal';
import ArrowNavButton from '../components/ArrowNavButton';
import IconNavButton from '../components/IconNavButton';
import {
  CURRENT_YEAR,
  MONTHS_NAME,
  YEARS_HIJRIYAH,
  type FastDateEntry,
} from '../constants';
import {isTablet} from '../useIsTablet';
import {syncCalendarEvents} from '../services/calendarService';
import {scheduleNextFastingNotification} from '../services/notificationService';
import {Colors, textStyles} from '../theme';
import {Images} from '../assets/images';

const TABLET_PAGES = [
  [0, 1, 2, 3],
  [4, 5, 6, 7],
  [8, 9, 10, 11],
];

const CalendarScreen: React.FC = () => {
  const insets = useSafeAreaInsets();
  const tablet = isTablet();
  const maxPage = tablet ? 2 : 11;

  const pagerRef = useRef<PagerView>(null);
  const [currentPage, setCurrentPage] = useState(() => {
    const m = new Date().getMonth();
    return tablet ? Math.floor(m / 4) : m;
  });
  const [monthPickerVisible, setMonthPickerVisible] = useState(false);
  const [fastingLegendVisible, setFastingLegendVisible] = useState(false);
  const [infoVisible, setInfoVisible] = useState(false);
  const allFastDates = useRef<FastDateEntry[]>([]);
  const collectedMonths = useRef(new Set<number>());
  const servicesTriggered = useRef(false);

  useEffect(() => {
    const year = new Date().getFullYear();
    if (year > CURRENT_YEAR) {
      Alert.alert(
        `Update ${year} belum tersedia`,
        `Kalender Puasa untuk tahun ${year} belum tersedia. Aplikasi ini tidak bisa digunakan hingga update selanjutnya ready. Silakan tunggu.`,
        [{text: 'OK'}],
      );
    }
  }, []);

  const handleFastDatesCollected = useCallback(
    (entries: FastDateEntry[], monthIdx: number) => {
      if (collectedMonths.current.has(monthIdx)) return;
      collectedMonths.current.add(monthIdx);
      allFastDates.current = [...allFastDates.current, ...entries];

      if (collectedMonths.current.size === 12 && !servicesTriggered.current) {
        servicesTriggered.current = true;
        const sorted = allFastDates.current.sort(
          (a, b) => a.month * 100 + a.day - (b.month * 100 + b.day),
        );
        syncCalendarEvents(sorted);
        scheduleNextFastingNotification(sorted);
      }
    },
    [],
  );

  const onPageSelected = (e: {nativeEvent: {position: number}}) => {
    setCurrentPage(e.nativeEvent.position);
  };

  const goPrev = () => {
    if (currentPage > 0) {
      pagerRef.current?.setPage(currentPage - 1);
    }
  };

  const goNext = () => {
    if (currentPage < maxPage) {
      pagerRef.current?.setPage(currentPage + 1);
    }
  };

  const goToMonth = (monthIndex: number) => {
    const page = tablet ? Math.floor(monthIndex / 4) : monthIndex;
    pagerRef.current?.setPage(page);
    setMonthPickerVisible(false);
  };

  const screenWidth = Dimensions.get('window').width;
  const halfWidth = screenWidth / 2;

  const topPad = Math.max(insets.top, Platform.OS === 'ios' ? 8 : 4);

  const renderPhonePages = () =>
    MONTHS_NAME.map((_, i) => (
      <View key={i} style={styles.page}>
        <MonthView
          monthIndex={i}
          onFastDatesCollected={entries =>
            handleFastDatesCollected(entries, i)
          }
        />
      </View>
    ));

  const renderTabletPages = () =>
    TABLET_PAGES.map((group, pageIdx) => (
      <View key={pageIdx} style={styles.page}>
        <View style={styles.tabletGrid}>
          {group.map(monthIdx => (
            <View key={monthIdx} style={[styles.tabletCell, {width: halfWidth}]}>
              <MonthView
                monthIndex={monthIdx}
                compact
                containerWidth={halfWidth - 10}
                onFastDatesCollected={entries =>
                  handleFastDatesCollected(entries, monthIdx)
                }
              />
            </View>
          ))}
        </View>
      </View>
    ));

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={Colors.screenBg} />

      <View style={[styles.navRow, {paddingTop: topPad}]}>
        <ArrowNavButton
          normal={Images.left}
          active={Images.leftActive}
          onPress={goPrev}
          disabled={currentPage <= 0}
        />

        {tablet ? (
          <View style={styles.tabletHeaderCenter}>
            <Text style={[textStyles.monthTitle, styles.tabletYearText]} allowFontScaling={false}>
              {CURRENT_YEAR} Masehi
            </Text>
            <Text style={[textStyles.monthSubtitle, styles.tabletHijriText]} allowFontScaling={false}>
              {YEARS_HIJRIYAH[0]} - {YEARS_HIJRIYAH[1]} Hijriyah
            </Text>
          </View>
        ) : (
          <View style={styles.navSpacer} />
        )}

        <ArrowNavButton
          normal={Images.right}
          active={Images.rightActive}
          onPress={goNext}
          disabled={currentPage >= maxPage}
        />
      </View>

      <PagerView
        ref={pagerRef}
        style={styles.pager}
        initialPage={
          tablet ? Math.floor(new Date().getMonth() / 4) : new Date().getMonth()
        }
        onPageSelected={onPageSelected}>
        {tablet ? renderTabletPages() : renderPhonePages()}
      </PagerView>

      <View
        style={[
          styles.footer,
          {paddingBottom: Math.max(insets.bottom, 6)},
        ]}>
        <View style={styles.footerRow}>
          {!tablet && (
            <Text
              style={[textStyles.yearNote, styles.yearNote]}
              allowFontScaling={false}>
              {CURRENT_YEAR} Masehi{'\n'}
              {YEARS_HIJRIYAH[0]} - {YEARS_HIJRIYAH[1]} Hijriyah
            </Text>
          )}
          {tablet && <View style={styles.footerSpacerTablet} />}
          <View style={[styles.footerIcons, tablet && styles.footerIconsTablet]}>
            <IconNavButton
              normal={Images.date}
              active={Images.dateActive}
              onPress={() => setMonthPickerVisible(true)}
            />
            <IconNavButton
              normal={Images.book}
              active={Images.bookActive}
              onPress={() => setFastingLegendVisible(true)}
            />
            <IconNavButton
              normal={Images.info}
              active={Images.infoActive}
              onPress={() => setInfoVisible(true)}
            />
          </View>
        </View>

        <Pressable
          style={styles.pullBar}
          onPress={() => setFastingLegendVisible(true)}
          accessibilityRole="button"
          accessibilityLabel="Buka keterangan puasa"
          accessibilityHint="Menampilkan penjelasan jenis puasa">
          <Text style={[textStyles.legendTitle, styles.pullBarTitle]} allowFontScaling={false}>
            Keterangan puasa
          </Text>
          <Text style={[textStyles.legendBody, styles.pullBarHint]} allowFontScaling={false}>
            Tarik ke atas atau ketuk untuk membuka
          </Text>
          <Image source={Images.pull} style={styles.pullBarImg} resizeMode="contain" />
        </Pressable>
      </View>

      <MonthPickerModal
        visible={monthPickerVisible}
        onClose={() => setMonthPickerVisible(false)}
        onSelectMonth={goToMonth}
      />

      <FastingLegendModal
        visible={fastingLegendVisible}
        onClose={() => setFastingLegendVisible(false)}
      />

      <InfoModal visible={infoVisible} onClose={() => setInfoVisible(false)} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.screenBg,
  },
  navRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingBottom: 2,
    zIndex: 10,
  },
  navSpacer: {
    flex: 1,
  },
  tabletHeaderCenter: {
    alignItems: 'center',
    flex: 1,
  },
  tabletYearText: {
    fontSize: 17,
    color: Colors.textMuted,
  },
  tabletHijriText: {
    fontSize: 13,
    color: Colors.textMuted,
    marginTop: 2,
  },
  pager: {
    flex: 1,
  },
  page: {
    flex: 1,
  },
  tabletGrid: {
    flex: 1,
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  tabletCell: {
    height: '50%',
  },
  footer: {
    backgroundColor: Colors.screenBg,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: Colors.rowDivider,
  },
  footerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingTop: 8,
    paddingBottom: 4,
  },
  yearNote: {
    flex: 1,
    fontSize: 12,
    color: Colors.yearNote,
    textAlign: 'center',
    lineHeight: 17,
    paddingRight: 4,
  },
  footerSpacerTablet: {
    flex: 1,
  },
  footerIcons: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  footerIconsTablet: {
    flex: 1,
    justifyContent: 'center',
  },
  pullBar: {
    alignItems: 'center',
    paddingTop: 8,
    paddingBottom: 6,
    backgroundColor: Colors.white,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: Colors.rowDivider,
  },
  pullBarTitle: {
    fontSize: 14,
    color: Colors.textMuted,
    marginBottom: 2,
  },
  pullBarHint: {
    fontSize: 11,
    color: Colors.yearNote,
    marginBottom: 4,
    textAlign: 'center',
    paddingHorizontal: 16,
  },
  pullBarImg: {
    width: Math.min(107, Dimensions.get('window').width * 0.45),
    height: 32,
  },
});

export default CalendarScreen;
