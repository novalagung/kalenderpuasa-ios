# Kalender Puasa for Android: first Play Store release

The listing assets and text are ready, and the app builds a signed Play bundle. Firebase registration and the upload key are done; the sections below stay as a reference for setting them up again.

Package name: `com.novalagung.kalenderpuasa`. Version: `versionCode 1`, `versionName "1.0"`.

## What's in this folder

The layout follows [fastlane supply](https://docs.fastlane.tools/actions/supply/), so `fastlane supply --metadata_path release/android/metadata` can upload it later. You can also copy each file into Play Console by hand.

| File | Play Console field | Spec |
|---|---|---|
| `metadata/id/title.txt` | App name | 19 of 30 characters |
| `metadata/id/short_description.txt` | Short description | 68 of 80 characters |
| `metadata/id/full_description.txt` | Full description | 1,178 of 4,000 characters |
| `metadata/id/changelogs/1.txt` | Release notes for versionCode 1 | 139 of 500 characters |
| `metadata/id/images/icon.png` | App icon | 512×512 PNG |
| `metadata/id/images/featureGraphic.png` | Feature graphic | 1024×500 PNG |
| `metadata/id/images/phoneScreenshots/*.png` | Phone screenshots | 4 screenshots, 1080×1920 (9:16) |

The listing is in Indonesian (`id`, the default language) and English (`en-US`, added as a translation). [LISTING.md](LISTING.md) has every text field in both languages, plus the release notes, ready to paste. `store-listing-translations.csv` has the same text for Play Console's "Import translations with AI" upload. Choose "Indonesian – id" as the default language when you create the app.

There are no tablet screenshots yet. They're optional, but Play shows the app as "designed for tablets" only when they exist, and the app does have a 4-month tablet layout.

## 1. Register the new package in Firebase

Done: `android/app/google-services.json` lists both `com.kalenderpuasa` and `com.novalagung.kalenderpuasa`. Without the new package in it, the build fails.

1. In Firebase project `kalenderpuasa-e2dfa`, go to Project settings, then Add app, then Android, and enter package name `com.novalagung.kalenderpuasa`.
2. Download the new `google-services.json` and replace `android/app/google-services.json`.
3. Once nothing uses the old `com.kalenderpuasa` Android app, you can delete it from Firebase.

## 2. Create the upload key

Keep the keystore and passwords outside the repo, and back them up. With Play App Signing, a lost upload key can be reset through Play support, but that takes days.

```sh copy Copy Keystore Command
keytool -genkeypair -v -storetype PKCS12 -keystore ~/keys/kalenderpuasa-upload.jks -alias kalenderpuasa-upload -keyalg RSA -keysize 2048 -validity 10000
```

Then add the key to `~/.gradle/gradle.properties`, not the project's `gradle.properties`:

```properties copy Copy Gradle Properties
KALENDERPUASA_UPLOAD_STORE_FILE=/path/to/keys/kalenderpuasa-upload.jks
KALENDERPUASA_UPLOAD_STORE_PASSWORD=...
KALENDERPUASA_UPLOAD_KEY_ALIAS=kalenderpuasa-upload
KALENDERPUASA_UPLOAD_KEY_PASSWORD=...
```

If these properties are missing, release builds are signed with the debug key, and Play Console rejects them.

## 3. Build the bundle

```sh copy Copy Build Command
cd android && ./gradlew bundleRelease
```

The bundle is written to `android/app/build/outputs/bundle/release/app-release.aab`. Check it's signed with your upload key, not `CN=Android Debug`:

```sh copy Copy Verify Command
jarsigner -verify -verbose:summary -certs android/app/build/outputs/bundle/release/app-release.aab | grep -m1 CN=
```

## 4. Fill in Play Console

- **Create the app:** Kalender Puasa, a free App, default language Indonesian.
- **Privacy policy URL (required):** the app reads and writes the calendar and uses Firebase Analytics. Use https://kalenderpuasa.novalagung.com/privasi/ (English: https://kalenderpuasa.novalagung.com/en/privacy/).
- **Ads:** No. The app has no ads SDK.
- **Advertising ID:** Yes, for Analytics. Firebase Analytics adds the `AD_ID` permission.
- **Content rating:** answer the questionnaire. The app has no violence, user content, or purchases, so it should get a rating for all ages.
- **Target audience:** 18 and over, or 13 and over. Pick an age group that doesn't include children, unless you want to meet the Families policy.
- **Category:** Productivity, or Lifestyle.
- **Data safety (draft):** confirm this against [Firebase's Play disclosure guide](https://firebase.google.com/docs/android/play-data-disclosure) and [Google Analytics' guide](https://support.google.com/analytics/answer/11582702).
  - Collected: Device or other IDs, and App activity (app interactions). Both are used for Analytics, aren't shared, and are encrypted in transit.
  - Calendar: events are written to the device calendar on the device itself. Nothing from the calendar is sent anywhere, so it isn't "collected".
  - There are no accounts and no account deletion.
- **Release track:** upload the bundle to Internal testing first, install it from Play, check notifications and calendar sync on a real phone, then promote it to Production.

## Known issues

- **Crashlytics isn't installed.** Android crashes are only visible in Play Console's Android vitals.
- **Text is clipped on short 16:9 phones** for months that need six rows (Januari, Mei and Oktober 2027). On a 1080×1920 screen, the "2027 Masehi" text under the grid slides under the toolbar. Taller phones like the Pixel 7 aren't affected.
- **`SCHEDULE_EXACT_ALARM` is declared but unused.** Reminders use notifee's normal timestamp trigger, so the permission can be removed from `AndroidManifest.xml`.
