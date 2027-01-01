//
//  NSObject+Constant.m
//  Kalender Puasa
//
//  Created by Noval Agung Prayogo on 29/12/17.
//  Copyright © 2017 Noval Agung Prayogo. All rights reserved.
//

#import "Constant.h"

@implementation Constant

+ (NSString *)getItmsUrl {
    return @"itms-apps://itunes.apple.com/app/id796222919";
}

+ (int)getCurrentYear {
    return 2027;
}

+ (NSArray *)getYearsHijriyah {
    return @[@1448, @1449];
}

+ (NSDictionary *)getMonthsMapping {
    NSMutableDictionary *months = [[NSMutableDictionary alloc] init];
    [months setObject:@{@"name": @"JANUARI",
                        @"iname": @[
                            @"23 Rajab",
                            [NSString stringWithFormat:@"23 Sya'ban %@H", [self getYearsHijriyah][0]]
                        ],
                        @"left": @5,
                        @"length": @31,
                        @"prevhijriyahstart": @21,
                        @"hijriyahday1": @[@9]} forKey:@"JANUARI"];
    
    [months setObject:@{@"name": @"FEBRUARI",
                        @"iname": @[
                            @"24 Sya'ban",
                            [NSString stringWithFormat:@"21 Ramadhan %@H", [self getYearsHijriyah][0]]
                        ],
                        @"left": @1,
                        @"length": @28,
                        @"hijriyahday1": @[@8]} forKey:@"FEBRUARI"];
    
    [months setObject:@{@"name": @"MARET",
                        @"iname": @[
                            @"22 Ramadhan",
                            [NSString stringWithFormat:@"22 Syawal %@H", [self getYearsHijriyah][0]]
                        ],
                        @"left": @1,
                        @"length": @31,
                        @"hijriyahday1": @[@10]} forKey:@"MARET"];
    
    [months setObject:@{@"name": @"APRIL",
                        @"iname": @[
                            @"23 Syawal",
                            [NSString stringWithFormat:@"23 Dzulqa'dah %@H", [self getYearsHijriyah][0]]
                        ],
                        @"left": @4,
                        @"length": @30,
                        @"hijriyahday1": @[@8]} forKey:@"APRIL"];
    
    [months setObject:@{@"name": @"MEI",
                        @"iname": @[
                            @"24 Dzulqa'dah",
                            [NSString stringWithFormat:@"24 Dzulhijjah %@H", [self getYearsHijriyah][0]]
                        ],
                        @"left": @6,
                        @"length": @31,
                        @"hijriyahday1": @[@8]} forKey:@"MEI"];
    
    [months setObject:@{@"name": @"JUNI",
                        @"iname": @[
                            [NSString stringWithFormat:@"25 Dzulhijjah %@H", [self getYearsHijriyah][0]],
                            [NSString stringWithFormat:@"25 Muharram %@H", [self getYearsHijriyah][1]]
                        ],
                        @"left": @2,
                        @"length": @30,
                        @"hijriyahday1": @[@6]} forKey:@"JUNI"];
    
    [months setObject:@{@"name": @"JULI",
                        @"iname": @[
                            @"26 Muharram",
                            [NSString stringWithFormat:@"26 Shafar %@H", [self getYearsHijriyah][1]]
                        ],
                        @"left": @4,
                        @"length": @31,
                        @"hijriyahday1": @[@6]} forKey:@"JULI"];
    
    [months setObject:@{@"name": @"AGUSTUS",
                        @"iname": @[
                            @"27 Shafar",
                            [NSString stringWithFormat:@"28 Rabi'ul Awal %@H", [self getYearsHijriyah][1]]
                        ],
                        @"left": @0,
                        @"length": @31,
                        @"hijriyahday1": @[@4]} forKey:@"AGUSTUS"];
    
    [months setObject:@{@"name": @"SEPTEMBER",
                        @"iname": @[
                            @"29 Rabi'ul Awal",
                            [NSString stringWithFormat:@"29 Rabi'ul Akhir %@H", [self getYearsHijriyah][1]]
                        ],
                        @"left": @3,
                        @"length": @30,
                        @"hijriyahday1": @[@2]} forKey:@"SEPTEMBER"];
    
    [months setObject:@{@"name": @"OKTOBER",
                        @"iname": @[
                            @"30 Rabi'ul Akhir",
                            [NSString stringWithFormat:@"1 Jumadil Akhir %@H", [self getYearsHijriyah][1]]
                        ],
                        @"left": @5,
                        @"length": @31,
                        @"hijriyahday1": @[@2, @31]} forKey:@"OKTOBER"];
    
    [months setObject:@{@"name": @"NOVEMBER",
                        @"iname": @[
                            @"2 Jumadil Akhir",
                            [NSString stringWithFormat:@"1 Rajab %@H", [self getYearsHijriyah][1]]
                        ],
                        @"left": @1,
                        @"length": @30,
                        @"hijriyahday1": @[@30]} forKey:@"NOVEMBER"];
    
    [months setObject:@{@"name": @"DESEMBER",
                        @"iname": @[
                            @"2 Rajab",
                            [NSString stringWithFormat:@"3 Sya'ban %@H", [self getYearsHijriyah][1]]
                        ],
                        @"left": @3,
                        @"length": @31,
                        @"hijriyahday1": @[@29]} forKey:@"DESEMBER"];
    
    
    return months;
}

+ (NSDictionary *)getFastingDates {
    NSMutableDictionary *f = [[NSMutableDictionary alloc] init];
    [f setObject:@{@"category": @"Puasa Ramadhan",
                   @"month": @{@"FEBRUARI": @[@8, @28],
                               @"MARET": @[@1, @9]}} forKey:@"Puasa Ramadhan"];

    [f setObject:@{@"category": @"Haram Berpuasa",
                   @"month": @{@"MARET": @10,
                               @"MEI": @[@17, @20]}} forKey:@"Haram Berpuasa"];
   
    [f setObject:@{@"category": @"Puasa Arafah",
                   @"month": @{@"MEI": @16}} forKey:@"Puasa Arafah"];
    
    [f setObject:@{@"category": @"Puasa Asyura & Tasu'a",
                   @"month": @{@"JUNI": @[@14, @15]}} forKey:@"Puasa Asyura & Tasu'a"];

    [f setObject:@{@"category": @"Puasa Ayyamul Bidh",
                   @"month": @{@"JANUARI": @[@21, @23],
                               @"MARET": @[@22, @24],
                               @"APRIL": @[@20, @22],
                               @"MEI": @[@21, @22],
                               @"JUNI": @[@18, @20],
                               @"JULI": @[@18, @20],
                               @"AGUSTUS": @[@16, @18],
                               @"SEPTEMBER": @[@14, @16],
                               @"OKTOBER": @[@14, @16],
                               @"NOVEMBER": @[@12, @14],
                               @"DESEMBER": @[@12, @14]}} forKey:@"Puasa Ayyamul Bidh"];
    
    return f;
}

+ (NSArray *)getFastingNames {
    return @[@"Puasa Ramadhan",
             @"Haram Berpuasa",
             @"Puasa Arafah",
             @"Puasa Asyura & Tasu'a",
             @"Puasa Ayyamul Bidh",
             @"Puasa Senin Kamis"];
}

+ (NSArray *)getFastingBaseColors {
    return @[@"ed962d", @"212429", @"99489a", @"f45d92", @"18a8df", @"5ca904"];
}

+ (NSArray *)getNumbersInArabic {
    return @[@"٠", @"١", @"٢", @"٣", @"٤", @"٥", @"٦", @"٧", @"٨", @"٩"];
}

+ (NSArray *)getMonthsName {
    return @[@"JANUARI",
             @"FEBRUARI",
             @"MARET",
             @"APRIL",
             @"MEI",
             @"JUNI",
             @"JULI",
             @"AGUSTUS",
             @"SEPTEMBER",
             @"OKTOBER",
             @"NOVEMBER",
             @"DESEMBER"];
}

+ (NSArray *)getMonthsBaseColor {
    return  @[@"ef6a9b",
              @"f9a37d",
              @"feb51a",
              @"865ca5",
              @"ef6a9b",
              @"f9a37d",
              @"feb51a",
              @"865ca5",
              @"ef6a9b",
              @"f9a37d",
              @"feb51a",
              @"865ca5"];
}

+ (NSArray *)getDaysName {
    return @[@"Ahad",
             @"Senin",
             @"Selasa",
             @"Rabu",
             @"Kamis",
             @"Jum'at",
             @"Sabtu"];
}

@end
