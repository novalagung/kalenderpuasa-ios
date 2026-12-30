//
//  Kalender_PuasaTests.m
//  Kalender PuasaTests
//
//  Checks the yearly data in Constant.m against rules that hold every year,
//  so a typo in next year's update fails here instead of on users' phones.
//

#import <XCTest/XCTest.h>
#import "../Kalender Puasa/Model/Constant.h"
#import "../Kalender Puasa/Utility/Localizer.h"

@interface Kalender_PuasaTests : XCTestCase
@end

@implementation Kalender_PuasaTests

#pragma mark - helpers

+ (NSArray<NSString *> *)hijriMonths {
    return @[@"Muharram", @"Shafar", @"Rabi'ul Awal", @"Rabi'ul Akhir", @"Jumadil Awal", @"Jumadil Akhir",
             @"Rajab", @"Sya'ban", @"Ramadhan", @"Syawal", @"Dzulqa'dah", @"Dzulhijjah"];
}

// "23 Sya'ban 1448H" -> day 23, month "Sya'ban"
- (void)parseHijriLabel:(NSString *)label day:(int *)day month:(NSString **)month {
    NSMutableArray *parts = [[label componentsSeparatedByString:@" "] mutableCopy];
    *day = [parts.firstObject intValue];
    [parts removeObjectAtIndex:0];
    if ([parts.lastObject hasSuffix:@"H"]) [parts removeLastObject];
    *month = [parts componentsJoinedByString:@" "];
}

// Days of a month marked for one fasting type, read the same way ViewController reads them:
// a number is one day, a 2-element array is an inclusive range, a longer array is a list of days.
- (NSSet<NSNumber *> *)daysFor:(NSString *)fastingName inMonth:(NSString *)monthName {
    id options = [Constant getFastingDates][fastingName][@"month"][monthName];
    NSMutableSet *days = [NSMutableSet set];
    if (!options) return days;
    if ([options isKindOfClass:[NSDictionary class]]) {
        // day -> reason key, e.g. {"10": "haram_reason_idul_fitri"}
        for (NSString *d in options) [days addObject:@(d.intValue)];
    } else if ([options isKindOfClass:[NSArray class]]) {
        NSArray *list = options;
        if (list.count > 2) {
            for (NSNumber *d in list) [days addObject:@(d.intValue)];
        } else if (list.count == 2) {
            for (int d = [list[0] intValue]; d <= [list[1] intValue]; d++) [days addObject:@(d)];
        }
    } else {
        [days addObject:@([options intValue])];
    }
    return days;
}

// Walks every day of the year and returns, per month, an array of @{ day, hday, hmonth }.
// The Hijri date starts from January's label and advances by one each day, resetting to 1
// on the days listed in "hijriyahday1".
- (NSDictionary<NSString *, NSArray *> *)hijriDatesByMonth {
    NSArray *hijriMonths = [Kalender_PuasaTests hijriMonths];
    NSDictionary *mapping = [Constant getMonthsMapping];

    int hday; NSString *hmonthName;
    [self parseHijriLabel:mapping[@"JANUARI"][@"iname"][0] day:&hday month:&hmonthName];
    NSUInteger hmonth = [hijriMonths indexOfObject:hmonthName];
    XCTAssertNotEqual(hmonth, NSNotFound, @"Unknown Hijri month in January label: %@", hmonthName);
    hday -= 1;

    NSMutableDictionary *result = [NSMutableDictionary dictionary];
    for (NSString *monthName in [Constant getMonthsName]) {
        NSDictionary *month = mapping[monthName];
        NSArray *day1s = month[@"hijriyahday1"];
        NSMutableArray *days = [NSMutableArray array];
        for (int d = 1; d <= [month[@"length"] intValue]; d++) {
            if ([day1s containsObject:@(d)]) {
                XCTAssertTrue(hday == 29 || hday == 30, @"%@ %d: Hijri month before it has %d days", monthName, d, hday);
                hday = 1;
                hmonth = (hmonth + 1) % 12;
            } else {
                hday += 1;
            }
            [days addObject:@{@"day": @(d), @"hday": @(hday), @"hmonth": hijriMonths[hmonth]}];
        }
        result[monthName] = days;
    }
    return result;
}

#pragma mark - tests

- (void)testMonthsStartOnTheRightWeekdayAndHaveTheRightLength {
    NSCalendar *gregorian = [[NSCalendar alloc] initWithCalendarIdentifier:NSCalendarIdentifierGregorian];
    NSArray *monthNames = [Constant getMonthsName];
    XCTAssertEqual(monthNames.count, 12);

    for (NSUInteger i = 0; i < monthNames.count; i++) {
        NSDictionary *month = [Constant getMonthsMapping][monthNames[i]];
        XCTAssertNotNil(month, @"No data for %@", monthNames[i]);

        NSDateComponents *c = [NSDateComponents new];
        c.year = [Constant getCurrentYear];
        c.month = i + 1;
        c.day = 1;
        NSDate *first = [gregorian dateFromComponents:c];
        long weekdayFromSunday = [gregorian component:NSCalendarUnitWeekday fromDate:first] - 1;
        NSUInteger length = [gregorian rangeOfUnit:NSCalendarUnitDay inUnit:NSCalendarUnitMonth forDate:first].length;

        XCTAssertEqual([month[@"left"] intValue], weekdayFromSunday, @"%@ starts on the wrong weekday", monthNames[i]);
        XCTAssertEqual([month[@"length"] intValue], (int)length, @"%@ has the wrong number of days", monthNames[i]);
    }
}

- (void)testHijriLabelsMatchTheDayByDayHijriDates {
    NSDictionary *dates = [self hijriDatesByMonth];
    for (NSString *monthName in [Constant getMonthsName]) {
        NSArray *labels = [Constant getMonthsMapping][monthName][@"iname"];
        NSArray *days = dates[monthName];
        NSDictionary *first = days.firstObject, *last = days.lastObject;

        int day; NSString *hmonth;
        [self parseHijriLabel:labels.firstObject day:&day month:&hmonth];
        XCTAssertEqual(day, [first[@"hday"] intValue], @"%@ start label %@", monthName, labels.firstObject);
        XCTAssertEqualObjects(hmonth, first[@"hmonth"], @"%@ start label %@", monthName, labels.firstObject);

        [self parseHijriLabel:labels.lastObject day:&day month:&hmonth];
        XCTAssertEqual(day, [last[@"hday"] intValue], @"%@ end label %@", monthName, labels.lastObject);
        XCTAssertEqualObjects(hmonth, last[@"hmonth"], @"%@ end label %@", monthName, labels.lastObject);
    }
}

- (void)testFastingDataIsReadableByTheApp {
    NSDictionary *mapping = [Constant getMonthsMapping];
    NSDictionary *fastings = [Constant getFastingDates];
    for (NSString *name in fastings) {
        XCTAssertNotEqual([[Constant getFastingNames] indexOfObject:name], NSNotFound, @"%@ has no name entry", name);
        NSDictionary *months = fastings[name][@"month"];
        for (NSString *monthName in months) {
            XCTAssertNotNil(mapping[monthName], @"%@ uses unknown month %@", name, monthName);
            id options = months[monthName];
            if ([options isKindOfClass:[NSArray class]]) {
                // ViewController reads element 0 and 1, so a 1-element array would crash.
                XCTAssertGreaterThanOrEqual([options count], 2, @"%@ %@", name, monthName);
            }
            for (NSNumber *d in [self daysFor:name inMonth:monthName]) {
                XCTAssertTrue(d.intValue >= 1 && d.intValue <= [mapping[monthName][@"length"] intValue], @"%@ %@ day %@", name, monthName, d);
            }
        }
    }
}

- (void)testFastingDaysFollowTheHijriCalendar {
    NSDictionary *dates = [self hijriDatesByMonth];
    int ramadhanDays = 0, arafahDays = 0, asyuraDays = 0, idulFitriDays = 0;

    for (NSString *monthName in [Constant getMonthsName]) {
        NSSet *ramadhan = [self daysFor:@"Puasa Ramadhan" inMonth:monthName];
        NSSet *haram = [self daysFor:@"Haram Berpuasa" inMonth:monthName];
        NSSet *arafah = [self daysFor:@"Puasa Arafah" inMonth:monthName];
        NSSet *asyura = [self daysFor:@"Puasa Asyura & Tasu'a" inMonth:monthName];
        NSSet *bidh = [self daysFor:@"Puasa Ayyamul Bidh" inMonth:monthName];

        for (NSDictionary *date in dates[monthName]) {
            NSNumber *d = date[@"day"];
            int hday = [date[@"hday"] intValue];
            NSString *hmonth = date[@"hmonth"];
            NSString *where = [NSString stringWithFormat:@"%@ %@ (%d %@)", d, monthName, hday, hmonth];

            BOOL isRamadhan = [hmonth isEqualToString:@"Ramadhan"];
            BOOL isIdulFitri = [hmonth isEqualToString:@"Syawal"] && hday == 1;
            BOOL isIdulAdhaOrTasyrik = [hmonth isEqualToString:@"Dzulhijjah"] && hday >= 10 && hday <= 13;
            BOOL isArafah = [hmonth isEqualToString:@"Dzulhijjah"] && hday == 9;
            BOOL isAsyuraTasua = [hmonth isEqualToString:@"Muharram"] && (hday == 9 || hday == 10);
            BOOL isBidh = hday >= 13 && hday <= 15 && !isRamadhan && !isIdulAdhaOrTasyrik;

            XCTAssertEqual([ramadhan containsObject:d], isRamadhan, @"Ramadhan mismatch on %@", where);
            XCTAssertEqual([haram containsObject:d], isIdulFitri || isIdulAdhaOrTasyrik, @"Haram mismatch on %@", where);
            id haramOptions = [Constant getFastingDates][@"Haram Berpuasa"][@"month"][monthName];
            if ([haramOptions isKindOfClass:[NSDictionary class]] && [haram containsObject:d]) {
                NSString *expected = isIdulFitri ? @"haram_reason_idul_fitri" : (hday == 10 ? @"haram_reason_idul_adha" : @"haram_reason_tasyrik");
                XCTAssertEqualObjects(haramOptions[d.stringValue], expected, @"Haram reason mismatch on %@", where);
            }
            XCTAssertEqual([arafah containsObject:d], isArafah, @"Arafah mismatch on %@", where);
            XCTAssertEqual([asyura containsObject:d], isAsyuraTasua, @"Asyura/Tasu'a mismatch on %@", where);
            XCTAssertEqual([bidh containsObject:d], isBidh, @"Ayyamul Bidh mismatch on %@", where);

            ramadhanDays += isRamadhan;
            arafahDays += isArafah;
            asyuraDays += isAsyuraTasua;
            idulFitriDays += isIdulFitri;
        }
    }

    XCTAssertTrue(ramadhanDays == 29 || ramadhanDays == 30, @"Ramadhan has %d days", ramadhanDays);
    XCTAssertEqual(arafahDays, 1);
    XCTAssertEqual(asyuraDays, 2);
    XCTAssertEqual(idulFitriDays, 1);
}

- (void)testHijriYearsFollowEachOther {
    NSArray *years = [Constant getYearsHijriyah];
    XCTAssertEqual(years.count, 2);
    XCTAssertEqual([years[1] intValue], [years[0] intValue] + 1);
}

#pragma mark - localization

- (NSDictionary<NSString *, NSString *> *)strings:(NSString *)table language:(NSString *)code {
    NSString *path = [NSBundle.mainBundle pathForResource:table ofType:@"strings" inDirectory:nil forLocalization:code];
    XCTAssertNotNil(path, @"%@.lproj/%@.strings is missing", code, table);
    return path ? [NSDictionary dictionaryWithContentsOfFile:path] : @{};
}

// "%1$@ on %2$d" -> {"1$@", "2$d"}
- (NSCountedSet<NSString *> *)placeholdersIn:(NSString *)text {
    NSRegularExpression *pattern = [NSRegularExpression regularExpressionWithPattern:@"%(\\d+\\$)?[@dDiuf]" options:0 error:nil];
    NSCountedSet *result = [NSCountedSet set];
    for (NSTextCheckingResult *match in [pattern matchesInString:text options:0 range:NSMakeRange(0, text.length)]) {
        [result addObject:[[text substringWithRange:match.range] substringFromIndex:1]];
    }
    return result;
}

- (void)withLanguage:(NSString *)code run:(void (^)(void))block {
    NSString *saved = [NSUserDefaults.standardUserDefaults stringForKey:@"app_language"];
    [Localizer setCurrentLanguageCode:code];
    block();
    if (saved) [Localizer setCurrentLanguageCode:saved];
    else [NSUserDefaults.standardUserDefaults removeObjectForKey:@"app_language"];
}

- (void)testEveryLanguageHasTheSameKeysAndPlaceholdersAsIndonesian {
    for (NSString *table in @[@"Localizable", @"InfoPlist"]) {
        NSDictionary *base = [self strings:table language:@"id"];
        XCTAssertGreaterThan(base.count, 0);
        for (NSDictionary *language in [Localizer availableLanguages]) {
            NSString *code = language[@"code"];
            NSDictionary *other = [self strings:table language:code];
            XCTAssertEqualObjects([NSSet setWithArray:other.allKeys], [NSSet setWithArray:base.allKeys], @"%@ %@ keys", code, table);
            for (NSString *key in base) {
                if (!other[key]) continue;
                XCTAssertGreaterThan([other[key] length], 0, @"%@ %@ is empty", code, key);
                XCTAssertEqualObjects([self placeholdersIn:other[key]], [self placeholdersIn:base[key]], @"%@ %@ placeholders", code, key);
            }
        }
    }
}

- (void)testUsersOfEarlierVersionsStayInIndonesian {
    // Earlier versions were Indonesian only and never saved a language; RateHelper's keys mark them.
    NSUserDefaults *defaults = NSUserDefaults.standardUserDefaults;
    NSArray *keys = @[@"app_language", @"install-date", @"rate-time", @"rate"];
    NSDictionary *saved = [defaults dictionaryWithValuesForKeys:keys];

    for (NSString *key in @[@"install-date", @"rate-time", @"rate"]) {
        for (NSString *k in keys) [defaults removeObjectForKey:k];
        [defaults setObject:[key isEqualToString:@"install-date"] ? [NSDate date] : @"2026-01-01" forKey:key];
        XCTAssertEqualObjects([Localizer currentLanguageCode], @"id", @"existing user marked by %@", key);
        XCTAssertEqualObjects([defaults stringForKey:@"app_language"], @"id", @"choice is kept for later launches");
    }

    for (NSString *k in keys) {
        if (saved[k] == NSNull.null) [defaults removeObjectForKey:k];
        else [defaults setObject:saved[k] forKey:k];
    }
}

- (void)testEveryReasonInTheDataHasAText {
    NSDictionary *base = [self strings:@"Localizable" language:@"id"];
    NSDictionary *fastingDates = [Constant getFastingDates];
    for (NSString *fastingName in fastingDates) {
        NSDictionary *months = fastingDates[fastingName][@"month"];
        for (NSString *monthName in months) {
            id options = months[monthName];
            if (![options isKindOfClass:[NSDictionary class]]) continue;
            for (NSString *day in options) {
                XCTAssertNotNil(base[options[day]], @"%@ %@ %@: no text for %@", fastingName, monthName, day, options[day]);
            }
        }
    }
}

- (void)testFastingMessagesReadCorrectlyInEachLanguage {
    // 4 January 2027 is a Monday; 10 March 2027 (a Wednesday) is Idul Fitri.
    NSDictionary *monday = @{@"day": @"4", @"month": @1, @"weekday": @1, @"categoryKey": @"fasting_category_monday_thursday"};
    NSDictionary *eid = @{@"day": @"10", @"month": @3, @"weekday": @3, @"categoryKey": @"fasting_category_prohibited", @"reasonKey": @"haram_reason_idul_fitri"};

    [self withLanguage:@"id" run:^{
        XCTAssertEqualObjects([Localizer fastingMessageFor:monday year:2027], @"Disunnahkan berpuasa Senin Kamis, pada Senin tanggal 4 Januari 2027.");
        XCTAssertEqualObjects([Localizer fastingMessageFor:eid year:2027], @"Diharamkan berpuasa karena hari raya Idul Fitri, pada Rabu tanggal 10 Maret 2027.");
        XCTAssertEqualObjects([Localizer hijriLabel:@"23 Sya'ban 1448H"], @"23 Sya'ban 1448H");
    }];
    [self withLanguage:@"en" run:^{
        XCTAssertEqualObjects([Localizer fastingMessageFor:monday year:2027], @"The Monday & Thursday fast is Sunnah on Monday, January 4, 2027.");
        XCTAssertEqualObjects([Localizer fastingMessageFor:eid year:2027], @"Fasting is prohibited because it is Eid al-Fitr on Wednesday, March 10, 2027.");
        XCTAssertEqualObjects([Localizer hijriLabel:@"23 Sya'ban 1448H"], @"23 Sha'ban 1448 AH");
        XCTAssertEqualObjects([Localizer hijriLabel:@"1 Rabi'ul Awal"], @"1 Rabi al-Awwal");
    }];
}

- (void)testEveryHijriLabelInTheDataIsTranslated {
    NSArray *indonesianOnly = @[@"Shafar", @"Rabi'ul", @"Jumadil", @"Sya'ban", @"Ramadhan", @"Syawal", @"Dzul", @"1448H", @"1449H"];
    [self withLanguage:@"en" run:^{
        for (NSString *monthName in [Constant getMonthsName]) {
            for (NSString *label in [Constant getMonthsMapping][monthName][@"iname"]) {
                NSString *translated = [Localizer hijriLabel:label];
                for (NSString *word in indonesianOnly) {
                    XCTAssertFalse([translated containsString:word], @"%@: \"%@\" became \"%@\"", monthName, label, translated);
                }
            }
        }
    }];
}

@end
