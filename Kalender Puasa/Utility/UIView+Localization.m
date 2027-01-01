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
    
    // Translations can be longer or taller than the Indonesian the layout was drawn for,
    // so text that does not fit shrinks instead of being cut off. Text that fits keeps its size.
    NSString *text = [Localizer string:l10nKey];
    if ([self isKindOfClass:[UILabel class]]) {
        UILabel *label = (UILabel *)self;
        label.text = text;
        label.adjustsFontSizeToFitWidth = YES;
        label.minimumScaleFactor = label.minimumScaleFactor > 0 ? MIN(label.minimumScaleFactor, 0.7) : 0.7;
    } else if ([self isKindOfClass:[UIButton class]]) {
        UIButton *button = (UIButton *)self;
        [button setTitle:text forState:UIControlStateNormal];
        button.titleLabel.adjustsFontSizeToFitWidth = YES;
        button.titleLabel.minimumScaleFactor = 0.7;
    } else if ([self isKindOfClass:[UITextView class]]) {
        UITextView *textView = (UITextView *)self;
        textView.text = text;
        dispatch_async(dispatch_get_main_queue(), ^{
            [textView shrinkFontToFit];
        });
    }
}

- (void)shrinkFontToFit {
    UITextView *textView = (UITextView *)self;
    // On iPhone the isbat note overhangs its container, and the part below it is off screen,
    // so measure against the container.
    CGFloat visibleHeight = MIN(textView.bounds.size.height,
                                CGRectGetHeight(textView.superview.bounds) - CGRectGetMinY(textView.frame));
    CGFloat minimumSize = textView.font.pointSize * 0.7;
    while (textView.font.pointSize > minimumSize &&
           [textView sizeThatFits:CGSizeMake(textView.bounds.size.width, CGFLOAT_MAX)].height - textView.textContainerInset.bottom > visibleHeight) {
        textView.font = [textView.font fontWithSize:textView.font.pointSize - 0.5];
    }
}

@end
