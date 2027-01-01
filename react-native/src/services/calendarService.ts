import RNCalendarEvents, {CalendarEventWritable} from 'react-native-calendar-events';
import {Platform} from 'react-native';
import {CURRENT_YEAR, MONTHS_NAME, type FastDateEntry} from '../constants';

const CALENDAR_TITLE = `Kalender Puasa ${CURRENT_YEAR}`;

function buildEventMessage(entry: FastDateEntry): string {
  let whatFast: string;
  if (entry.fastingName === 'Haram Berpuasa') {
    whatFast = 'Diharamkan Berpuasa';
  } else if (entry.fastingName === 'Puasa Ramadhan') {
    whatFast = 'Diwajibkan Berpuasa Ramadhan';
  } else {
    whatFast = `Disunnahkan ${entry.fastingName.replace('Puasa', 'Berpuasa')}`;
  }
  return `${whatFast}, pada ${entry.dayName} tanggal ${entry.day} ${entry.monthName} ${CURRENT_YEAR}.\n\nSilakan ikuti waktu lokal subuh dan maghrib masing-masing, untuk mengetahui detail kapan puasa dimulai dan berakhir`;
}

async function findOrCreateCalendar(): Promise<string | null> {
  try {
    const calendars = await RNCalendarEvents.findCalendars();
    const existing = calendars.find(c => c.title === CALENDAR_TITLE && c.allowsModifications);
    if (existing) {
      return existing.id;
    }

    const source =
      Platform.OS === 'ios'
        ? calendars.find(c => c.source === 'iCloud') ??
          calendars.find(c => c.isPrimary) ??
          calendars[0]
        : calendars.find(c => c.isPrimary) ?? calendars[0];

    if (!source) return null;

    const newCalId = await RNCalendarEvents.saveCalendar({
      title: CALENDAR_TITLE,
      color: '#ed962d',
      entityType: 'event',
      name: CALENDAR_TITLE,
      accessLevel: 'owner',
      ownerAccount: source.source,
      source: {
        name: source.source,
        type: source.type,
        isLocalAccount: source.type === 'LOCAL',
      },
    });

    return newCalId;
  } catch (e) {
    console.warn('Calendar findOrCreate error:', e);
    return null;
  }
}

export async function syncCalendarEvents(
  fastDateAll: FastDateEntry[],
): Promise<void> {
  try {
    const authStatus = await RNCalendarEvents.requestPermissions();
    if (authStatus !== 'authorized') {
      console.log('Calendar permission not granted:', authStatus);
      return;
    }

    const calendarId = await findOrCreateCalendar();
    if (!calendarId) {
      console.warn('Could not find or create calendar');
      return;
    }

    const startOfYear = new Date(CURRENT_YEAR, 0, 1).toISOString();
    const endOfYear = new Date(CURRENT_YEAR, 11, 31, 23, 59, 59).toISOString();
    const existingEvents = await RNCalendarEvents.fetchAllEvents(
      startOfYear,
      endOfYear,
      [calendarId],
    );

    if (existingEvents.length > 0) {
      console.log(`Calendar "${CALENDAR_TITLE}" already has ${existingEvents.length} events, skipping sync`);
      return;
    }

    const now = new Date();

    for (const entry of fastDateAll) {
      const dueDate = new Date(CURRENT_YEAR, entry.month - 1, entry.day);
      if (dueDate <= now) continue;

      const message = buildEventMessage(entry);

      const startDate = new Date(CURRENT_YEAR, entry.month - 1, entry.day, 3, 0, 0);
      const endDate = new Date(CURRENT_YEAR, entry.month - 1, entry.day, 18, 0, 0);

      const alarmDayBeforeMorning = new Date(startDate);
      alarmDayBeforeMorning.setDate(alarmDayBeforeMorning.getDate() - 1);
      alarmDayBeforeMorning.setHours(9, 0, 0, 0);

      const alarmDayBeforeEvening = new Date(startDate);
      alarmDayBeforeEvening.setDate(alarmDayBeforeEvening.getDate() - 1);
      alarmDayBeforeEvening.setHours(20, 0, 0, 0);

      const minutesBeforeMorning = Math.round(
        (startDate.getTime() - alarmDayBeforeMorning.getTime()) / 60000,
      );
      const minutesBeforeEvening = Math.round(
        (startDate.getTime() - alarmDayBeforeEvening.getTime()) / 60000,
      );

      const eventDetails: CalendarEventWritable = {
        calendarId,
        startDate: startDate.toISOString(),
        endDate: endDate.toISOString(),
        allDay: false,
        alarms: [
          {date: -minutesBeforeMorning},
          {date: -minutesBeforeEvening},
        ],
      };

      try {
        await RNCalendarEvents.saveEvent(message, eventDetails);
      } catch (e) {
        console.warn('Save event error:', e);
      }
    }

    console.log('Calendar sync completed');
  } catch (e) {
    console.warn('syncCalendarEvents error:', e);
  }
}
