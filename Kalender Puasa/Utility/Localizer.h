//
//  Localizer.h
//  Kalender Puasa
//
//  All user-visible text goes through this class so the app language can differ from the
//  iOS language. To add a language: add <code>.lproj/Localizable.strings with every key from
//  id.lproj, then list the code in availableLanguages. The unit tests check that every
//  language has every key with the same placeholders.
//

#import <Foundation/Foundation.h>

@interface Localizer : NSObject

+ (NSString *)currentLanguageCode;
+ (void)setCurrentLanguageCode:(NSString *)languageCode;
+ (void)applyLanguageToSystem;
+ (NSArray<NSDictionary *> *)availableLanguages;
+ (NSString *)string:(NSString *)key;

// month: 1-12. weekday: 0 = Sunday ... 6 = Saturday.
+ (NSString *)monthName:(NSInteger)month;
+ (NSString *)monthShortName:(NSInteger)month;
+ (NSString *)dayName:(NSInteger)weekday;
+ (NSString *)dayInitial:(NSInteger)weekday;
+ (NSString *)longDateWithWeekday:(NSInteger)weekday day:(NSInteger)day month:(NSInteger)month year:(NSInteger)year;

// The sentence for one fasting day, such as "Disunnahkan berpuasa Senin Kamis, pada Senin tanggal
// 4 Januari 2027." fastDate holds day, month, weekday, categoryKey and, for prohibited days, reasonKey.
+ (NSString *)fastingMessageFor:(NSDictionary *)fastDate year:(NSInteger)year;

// Translates a Hijri label from the calendar data, such as "23 Sya'ban 1448H".
+ (NSString *)hijriLabel:(NSString *)label;

@end
