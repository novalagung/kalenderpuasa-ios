import analytics from '@react-native-firebase/analytics';
import {CURRENT_YEAR} from '../constants';

let initialized = false;

/**
 * Initializes Firebase Analytics (native SDK auto-starts from google-services.json on Android).
 * Mirrors legacy iOS `[FIRApp configure]` + FirebaseAnalytics usage.
 */
export async function initFirebase(): Promise<void> {
  if (initialized) {
    return;
  }

  try {
    await analytics().setAnalyticsCollectionEnabled(true);
    await analytics().logAppOpen();
    await analytics().logEvent('kalender_puasa_open', {
      calendar_year: CURRENT_YEAR,
    });
    initialized = true;
  } catch (error) {
    if (__DEV__) {
      console.warn('Firebase Analytics init failed:', error);
    }
  }
}

export async function logAnalyticsEvent(
  name: string,
  params?: Record<string, string | number>,
): Promise<void> {
  if (!initialized) {
    return;
  }

  try {
    await analytics().logEvent(name, params);
  } catch (error) {
    if (__DEV__) {
      console.warn(`Firebase event "${name}" failed:`, error);
    }
  }
}

export async function logScreenView(screenName: string): Promise<void> {
  if (!initialized) {
    return;
  }

  try {
    await analytics().logScreenView({
      screen_name: screenName,
      screen_class: screenName,
    });
  } catch (error) {
    if (__DEV__) {
      console.warn(`Firebase screen view "${screenName}" failed:`, error);
    }
  }
}
