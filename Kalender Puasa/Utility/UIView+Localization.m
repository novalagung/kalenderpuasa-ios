//
//  UIView+Localization.m
//  Kalender Puasa
//

#import "UIView+Localization.h"
#import "Localizer.h"
#import <objc/runtime.h>

static char L10nKey;

@implementation UIView (Localization)

- (NSString *)l10nKey {
    return objc_getAssociatedObject(self, &L10nKey);
}

- (void)setL10nKey:(NSString *)l10nKey {
    objc_setAssociatedObject(self, &L10nKey, l10nKey, OBJC_ASSOCIATION_COPY_NONATOMIC);
    if (l10nKey.length == 0) return;
    
    NSString *text = [Localizer string:l10nKey];
    if ([self isKindOfClass:[UILabel class]]) {
        ((UILabel *)self).text = text;
    } else if ([self isKindOfClass:[UIButton class]]) {
        [(UIButton *)self setTitle:text forState:UIControlStateNormal];
    } else if ([self isKindOfClass:[UITextView class]]) {
        ((UITextView *)self).text = text;
    }
}

@end
