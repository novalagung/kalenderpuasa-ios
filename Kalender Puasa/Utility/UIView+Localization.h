//
//  UIView+Localization.h
//  Kalender Puasa
//
//  Lets storyboards localize text without an outlet per view: add a User Defined Runtime
//  Attribute "l10nKey" (String) on a UILabel, UIButton or UITextView, and the view shows
//  [Localizer string:l10nKey] instead of the text typed in the storyboard.
//

#import <UIKit/UIKit.h>

@interface UIView (Localization)

@property (nonatomic, copy) IBInspectable NSString *l10nKey;

@end
