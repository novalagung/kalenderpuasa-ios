# Contributing

Thanks for helping. Kalender Puasa is used by hundreds of thousands of people to plan their fasting, so correctness matters more than new features.

## Reporting a wrong date

If a date or Hijri label looks wrong, open an issue with the Gregorian date, what the app shows, what you expected, and the source (a page of the Kemenag calendar is best). The apps follow the Indonesian Hijri calendar from Kemenag, so dates can differ by a day from other countries' calendars; that is expected and not a bug.

## Pull requests

- Keep each pull request to one change, and describe what it changes for users.
- Build and test the app you changed, following its README: [`ios/`](ios/README.md), [`react-native/`](react-native/README.md) or [`website/`](website/README.md).
- For a calendar data change, say which source you checked it against, and update the test expectations in `ios/Kalender PuasaTests`.
- For a visible change, attach before and after screenshots on phone and tablet.
- Never commit `GoogleService-Info.plist`, `google-services.json`, keystores or passwords. They are gitignored; keep it that way.

## License

By contributing, you agree that your contribution is licensed under [CC BY-NC-SA 4.0](LICENSE), like the rest of the project.
