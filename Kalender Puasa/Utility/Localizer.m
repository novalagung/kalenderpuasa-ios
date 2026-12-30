//
//  Localizer.m
//  Kalender Puasa
//

#import "Localizer.h"

@implementation Localizer

static NSString *appLanguageKey = @"app_language";
static NSString *defaultLanguageCode = @"id";

+ (NSString *)currentLanguageCode {
    NSString *languageCode = [NSUserDefaults.standardUserDefaults stringForKey:appLanguageKey];
    if (languageCode.length > 0) {
        return languageCode;
    }
    
    // Decided once, then kept, so the app does not switch language by itself later.
    languageCode = [self firstLaunchLanguageCode];
    [self setCurrentLanguageCode:languageCode];
    return languageCode;
}

+ (NSString *)firstLaunchLanguageCode {
    // Versions before the language picker were Indonesian only; their users stay in Indonesian.
    // RateHelper has written one of these keys on every launch since the first release.
    NSUserDefaults *defaults = NSUserDefaults.standardUserDefaults;
    for (NSString *key in @[@"install-date", @"rate-time", @"rate"]) {
        if ([defaults objectForKey:key]) return defaultLanguageCode;
    }
    
    // A new install in Indonesia gets Indonesian even on an English iPhone, as before.
    if ([[NSLocale.currentLocale objectForKey:NSLocaleCountryCode] isEqualToString:@"ID"]) {
        return defaultLanguageCode;
    }
    
    NSArray *codes = [[self availableLanguages] valueForKey:@"code"];
    for (NSString *preferred in NSLocale.preferredLanguages) {
        NSString *code = [NSLocale localeWithLocaleIdentifier:preferred].languageCode;
        if ([codes containsObject:code]) return code;
    }
    return @"en";
}

+ (void)setCurrentLanguageCode:(NSString *)languageCode {
    [NSUserDefaults.standardUserDefaults setObject:languageCode forKey:appLanguageKey];
    [NSUserDefaults.standardUserDefaults synchronize];
}

+ (void)applyLanguageToSystem {
    // Makes iOS use the app language for layout direction, the Home Screen name and permission
    // prompts. iOS reads AppleLanguages when the app starts, so main() calls this first.
    [NSUserDefaults.standardUserDefaults setObject:@[[self currentLanguageCode]] forKey:@"AppleLanguages"];
}

+ (NSArray<NSDictionary *> *)availableLanguages {
    // Each language is listed in its own name, so people can find theirs whatever the current language is.
    // After Indonesian and English, ordered by number of Muslim speakers.
    return @[
        @{@"code": @"id", @"name": @"Bahasa Indonesia"},
        @{@"code": @"en", @"name": @"English"},
        @{@"code": @"ar", @"name": @"العربية"},
        @{@"code": @"bn", @"name": @"বাংলা"},
        @{@"code": @"ur", @"name": @"اردو"},
        @{@"code": @"fa", @"name": @"فارسی"},
        @{@"code": @"tr", @"name": @"Türkçe"},
        @{@"code": @"ha", @"name": @"Hausa"},
        @{@"code": @"ps", @"name": @"پښتو"},
        @{@"code": @"uz", @"name": @"Oʻzbekcha"},
        @{@"code": @"ms", @"name": @"Bahasa Melayu"},
        @{@"code": @"sw", @"name": @"Kiswahili"}
    ];
}

+ (NSBundle *)bundleForLanguageCode:(NSString *)languageCode {
    NSString *path = [NSBundle.mainBundle pathForResource:languageCode ofType:@"lproj"];
    if (path.length == 0) {
        path = [NSBundle.mainBundle pathForResource:defaultLanguageCode ofType:@"lproj"];
    }
    
    NSBundle *bundle = [NSBundle bundleWithPath:path];
    return bundle ?: NSBundle.mainBundle;
}

+ (NSString *)string:(NSString *)key {
    if (key.length == 0) {
        return @"";
    }
    
    NSBundle *bundle = [self bundleForLanguageCode:[self currentLanguageCode]];
    NSString *value = [bundle localizedStringForKey:key value:nil table:nil];
    if (value.length > 0 && ![value isEqualToString:key]) {
        return value;
    }
    
    NSBundle *fallbackBundle = [self bundleForLanguageCode:defaultLanguageCode];
    value = [fallbackBundle localizedStringForKey:key value:key table:nil];
    return value ?: key;
}

+ (NSArray<NSString *> *)monthKeySuffixes {
    return @[@"january", @"february", @"march", @"april", @"may", @"june",
             @"july", @"august", @"september", @"october", @"november", @"december"];
}

+ (NSArray<NSString *> *)dayKeySuffixes {
    return @[@"sunday", @"monday", @"tuesday", @"wednesday", @"thursday", @"friday", @"saturday"];
}

+ (NSString *)string:(NSString *)prefix at:(NSInteger)index in:(NSArray<NSString *> *)suffixes {
    if (index < 0 || index >= (NSInteger)suffixes.count) return @"";
    return [self string:[prefix stringByAppendingString:suffixes[index]]];
}

+ (NSString *)monthName:(NSInteger)month {
    return [self string:@"month_" at:month - 1 in:[self monthKeySuffixes]];
}

+ (NSString *)monthShortName:(NSInteger)month {
    return [self string:@"month_short_" at:month - 1 in:[self monthKeySuffixes]];
}

+ (NSString *)dayName:(NSInteger)weekday {
    return [self string:@"day_" at:weekday in:[self dayKeySuffixes]];
}

+ (NSString *)dayInitial:(NSInteger)weekday {
    return [self string:@"day_initial_" at:weekday in:[self dayKeySuffixes]];
}

+ (NSString *)longDateWithWeekday:(NSInteger)weekday day:(NSInteger)day month:(NSInteger)month year:(NSInteger)year {
    return [NSString stringWithFormat:[self string:@"date_long_format"],
            [self dayName:weekday], (int)day, [self monthName:month], (int)year];
}

+ (NSString *)fastingMessageFor:(NSDictionary *)fastDate year:(NSInteger)year {
    // A prohibited day names its reason; every other day uses the phrase of its category.
    NSString *phraseKey = fastDate[@"reasonKey"];
    if (phraseKey.length == 0) {
        NSString *categoryKey = fastDate[@"categoryKey"];
        phraseKey = [categoryKey stringByReplacingOccurrencesOfString:@"fasting_category_" withString:@"fasting_phrase_"];
    }
    NSString *date = [self longDateWithWeekday:[fastDate[@"weekday"] integerValue]
                                           day:[fastDate[@"day"] integerValue]
                                         month:[fastDate[@"month"] integerValue]
                                          year:year];
    return [NSString stringWithFormat:[self string:@"fasting_on_date_format"], [self string:phraseKey], date];
}

+ (NSString *)hijriLabel:(NSString *)label {
    // Month names as they are written in the calendar data files.
    NSDictionary<NSString *, NSString *> *monthKeys = @{
        @"Muharram": @"hijri_month_muharram",
        @"Shafar": @"hijri_month_safar",
        @"Rabi'ul Awal": @"hijri_month_rabiul_awal",
        @"Rabi'ul Akhir": @"hijri_month_rabiul_akhir",
        @"Jumadil Awal": @"hijri_month_jumadil_awal",
        @"Jumadil Akhir": @"hijri_month_jumadil_akhir",
        @"Rajab": @"hijri_month_rajab",
        @"Sya'ban": @"hijri_month_syaban",
        @"Ramadhan": @"hijri_month_ramadhan",
        @"Syawal": @"hijri_month_syawal",
        @"Dzulqa'dah": @"hijri_month_dzulqadah",
        @"Dzulhijjah": @"hijri_month_dzulhijjah",
    };
    
    NSRegularExpression *pattern = [NSRegularExpression regularExpressionWithPattern:@"^(\\d+) (.+?)(?: (\\d+)H)?$" options:0 error:nil];
    NSTextCheckingResult *match = [pattern firstMatchInString:label options:0 range:NSMakeRange(0, label.length)];
    if (!match) return label;
    
    NSString *day = [label substringWithRange:[match rangeAtIndex:1]];
    NSString *monthName = [label substringWithRange:[match rangeAtIndex:2]];
    NSString *monthKey = monthKeys[monthName];
    NSString *localizedMonth = monthKey ? [self string:monthKey] : monthName;
    
    if ([match rangeAtIndex:3].location == NSNotFound) {
        return [NSString stringWithFormat:[self string:@"hijri_date_format"], day, localizedMonth];
    }
    NSString *year = [label substringWithRange:[match rangeAtIndex:3]];
    return [NSString stringWithFormat:[self string:@"hijri_date_with_year_format"], day, localizedMonth, year];
}

@end
