# Kalender Puasa for Apple platforms

The App Store app for iPhone, iPad, Mac and Apple Vision Pro, written in Objective-C with UIKit and storyboards. It runs on iPhone and iPad with iOS 15.0 or later, on the Mac through Mac Catalyst, and on Apple Vision Pro.

[App Store](https://apps.apple.com/app/id796222919)

| ![](../resources/Screenshots/ipad/preview%201%20-%20front.jpg) | ![](../resources/Screenshots/mac/preview%201%20-%20front.png) |
|-|-|

## Requirements

- Xcode 26 or later (the current release is built with Xcode 27).
- A Firebase project's `GoogleService-Info.plist` (see below).

Dependencies come from Swift Package Manager and resolve when Xcode opens the project: the Firebase SDK (Analytics and Crashlytics) and [NVDate](https://github.com/novalagung/nvdate).

## Build and run

1. Put a `GoogleService-Info.plist` in `ios/Kalender Puasa/`. The file is gitignored because it belongs to the production Firebase project. For your own builds, create a free project in the [Firebase console](https://console.firebase.google.com/), add an iOS app with the bundle ID `com.novalagung.Kalender-Puasa`, and download its file. The app calls `[FIRApp configure]` at launch and stops if the file is missing.
2. Open `ios/Kalender Puasa.xcodeproj`. There's no `.xcworkspace` and no CocoaPods.
3. Pick the **Kalender Puasa** scheme and a simulator, then run.

## Tests

The unit tests check the year's data against itself: each month starts on the right weekday and has the right length, the Hijri labels match the day-by-day Hijri dates, fasting days fall on the right Hijri dates, and the Hijri years follow each other.

```sh
cd ios
xcodebuild test -project "Kalender Puasa.xcodeproj" -scheme "Kalender Puasa" \
  -destination 'platform=iOS Simulator,name=iPhone 17' \
  -only-testing:"Kalender PuasaTests"
```

## Project layout

| Path | Contents |
| --- | --- |
| `Kalender Puasa/Model/Constant.m` | The year's calendar: Gregorian year, Hijri years, where each Hijri month starts, and the fasting days |
| `Kalender Puasa/ViewControllers/` | The month screen, the fasting legend, the month picker and the info screen |
| `Kalender Puasa/Utility/` | Colors, device checks and the App Store rating prompt |
| `Kalender Puasa/Main_iPhone.storyboard`, `Main_iPad.storyboard` | One month per screen on iPhone, four months per screen on iPad |
| `Kalender PuasaTests/` | Calendar data tests |
| `fastlane/` | The TestFlight upload lane (the CI workflow that runs it is turned off) |
| `../resources/Sources/` | Each year's official Kemenag calendar, the source of the data |
| `../resources/Screenshots/` | App Store screenshots and their Photoshop sources |

## Yearly update

1. Add the new Kemenag PDF to [`resources/Sources/`](../resources/Sources).
2. In `Kalender Puasa/Model/Constant.m`, update `getCurrentYear`, `getYearsHijriyah`, every month in `getMonthsMapping` and the ranges in `getFastingDates`. For each month:
   - `left` is the weekday of the 1st, counting Sunday as 0.
   - `hijriyahday1` lists the Gregorian days on which a Hijri month starts.
   - `prevhijriyahstart` is set on January only, because the previous December isn't in the data. It is the Hijri date of 1 January minus 2, for example 21 when 1 January is 23 Rajab.
   - `iname` is the Hijri range shown under the month name.
3. Update the test expectations in `Kalender PuasaTests/Kalender_PuasaTests.m` and run the tests.
4. Check every month in the simulator against the PDF, on both iPhone and iPad.
5. Raise `MARKETING_VERSION` to `1.<year>.0`, raise the build number, and update the year in the app icon and splash images.
