import notifee, {
  AndroidImportance,
  TriggerType,
  TimestampTrigger,
} from '@notifee/react-native';
import {CURRENT_YEAR, type FastDateEntry} from '../constants';

const CHANNEL_ID = 'kalender-puasa';

async function ensureChannel(): Promise<void> {
  await notifee.createChannel({
    id: CHANNEL_ID,
    name: 'Kalender Puasa',
    description: 'Pengingat jadwal puasa',
    importance: AndroidImportance.HIGH,
    sound: 'default',
  });
}

function buildNotificationMessage(entry: FastDateEntry): string {
  let whatFast: string;
  if (entry.fastingName === 'Haram Berpuasa') {
    whatFast = 'diharamkan untuk Berpuasa';
  } else if (entry.fastingName === 'Puasa Ramadhan') {
    whatFast = 'diwajibkan untuk berpuasa Ramadhan';
  } else {
    whatFast = `disunnahkan untuk ${entry.fastingName.replace('Puasa', 'berpuasa')}`;
  }
  return `Reminder: Besok hari ${entry.dayName} tanggal ${entry.day} ${entry.monthName} ${CURRENT_YEAR} ${whatFast}`;
}

export async function scheduleNextFastingNotification(
  fastDateAll: FastDateEntry[],
): Promise<void> {
  try {
    await notifee.requestPermission();
    await ensureChannel();
    await notifee.cancelAllNotifications();

    const now = new Date();

    for (const entry of fastDateAll) {
      const dueDate = new Date(
        CURRENT_YEAR,
        entry.month - 1,
        entry.day,
        23,
        59,
        59,
      );
      const notifDate = new Date(dueDate);
      notifDate.setDate(notifDate.getDate() - 1);
      notifDate.setHours(10, 0, 0, 0);

      if (notifDate <= now) continue;

      const message = buildNotificationMessage(entry);

      const trigger: TimestampTrigger = {
        type: TriggerType.TIMESTAMP,
        timestamp: notifDate.getTime(),
      };

      await notifee.createTriggerNotification(
        {
          title: 'Kalender Puasa',
          body: message,
          android: {
            channelId: CHANNEL_ID,
            importance: AndroidImportance.HIGH,
            smallIcon: 'ic_launcher',
            sound: 'default',
            pressAction: {id: 'default'},
          },
          ios: {
            sound: 'default',
          },
        },
        trigger,
      );

      break;
    }

    const pending = await notifee.getTriggerNotificationIds();
    console.log('Scheduled notifications:', pending.length);
  } catch (e) {
    console.warn('scheduleNextFastingNotification error:', e);
  }
}
