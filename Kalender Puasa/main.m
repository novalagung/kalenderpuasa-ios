//
//  main.m
//  Kalender Puasa
//
//  Created by user210438 on 12/14/21.
//

#import <UIKit/UIKit.h>
#import "AppDelegate.h"
#import "Localizer.h"

int main(int argc, char * argv[]) {
    NSString * appDelegateClassName;
    @autoreleasepool {
        // Setup code that might create autoreleased objects goes here.
        appDelegateClassName = NSStringFromClass([AppDelegate class]);
        [Localizer applyLanguageToSystem];
    }
    return UIApplicationMain(argc, argv, nil, appDelegateClassName);
}
