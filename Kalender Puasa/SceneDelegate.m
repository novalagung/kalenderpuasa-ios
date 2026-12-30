//
//  SceneDelegate.m
//  Kalender Puasa
//

#import "SceneDelegate.h"
#import "AppDelegate.h"
#import "ViewController.h"
#import "UIDevice+Extends.h"

@implementation SceneDelegate

- (void)scene:(UIScene *)scene willConnectToSession:(UISceneSession *)session options:(UISceneConnectionOptions *)connectionOptions {
    if (![scene isKindOfClass:[UIWindowScene class]]) {
        return;
    }

    // Each device family has its own storyboard, which Info.plist used to pick through UIMainStoryboardFile.
    NSString *storyboardName = [UIDevice isIPad] ? @"Main_iPad" : @"Main_iPhone";
    UIStoryboard *storyboard = [UIStoryboard storyboardWithName:storyboardName bundle:nil];

    self.window = [[UIWindow alloc] initWithWindowScene:(UIWindowScene *)scene];
    self.window.rootViewController = [storyboard instantiateInitialViewController];
    ((AppDelegate *)[[UIApplication sharedApplication] delegate]).window = self.window;
    [self.window makeKeyAndVisible];
}

- (void)sceneDidBecomeActive:(UIScene *)scene {
    @try {
        [(ViewController *)self.window.rootViewController prepareForCurrentDay];
    } @catch (NSException *exception) {
        NSLog(@"error adding current day sign %@", exception);
    }
}

@end
