export const CURRENT_YEAR = 2027;

export const YEARS_HIJRIYAH = [1448, 1449];

export const MONTHS_NAME = [
  'JANUARI',
  'FEBRUARI',
  'MARET',
  'APRIL',
  'MEI',
  'JUNI',
  'JULI',
  'AGUSTUS',
  'SEPTEMBER',
  'OKTOBER',
  'NOVEMBER',
  'DESEMBER',
] as const;

export type MonthName = (typeof MONTHS_NAME)[number];

export const DAYS_NAME = [
  'Ahad',
  'Senin',
  'Selasa',
  'Rabu',
  'Kamis',
  "Jum'at",
  'Sabtu',
];

export const DAYS_SHORT = ['A', 'S', 'S', 'R', 'K', 'J', 'S'];

export const NUMBERS_IN_ARABIC = [
  '\u0660',
  '\u0661',
  '\u0662',
  '\u0663',
  '\u0664',
  '\u0665',
  '\u0666',
  '\u0667',
  '\u0668',
  '\u0669',
];

export interface MonthMapping {
  name: MonthName;
  iname: string[];
  left: number;
  length: number;
  prevhijriyahstart?: number;
  hijriyahday1: number[];
}

export function getMonthsMapping(): Record<MonthName, MonthMapping> {
  const h = YEARS_HIJRIYAH;
  return {
    JANUARI: {
      name: 'JANUARI',
      iname: ['23 Rajab', `23 Sya'ban ${h[0]}H`],
      left: 5,
      length: 31,
      prevhijriyahstart: 21,
      hijriyahday1: [9],
    },
    FEBRUARI: {
      name: 'FEBRUARI',
      iname: ["24 Sya'ban", `21 Ramadhan ${h[0]}H`],
      left: 1,
      length: 28,
      hijriyahday1: [8],
    },
    MARET: {
      name: 'MARET',
      iname: ['22 Ramadhan', `22 Syawal ${h[0]}H`],
      left: 1,
      length: 31,
      hijriyahday1: [10],
    },
    APRIL: {
      name: 'APRIL',
      iname: ['23 Syawal', `23 Dzulqa'dah ${h[0]}H`],
      left: 4,
      length: 30,
      hijriyahday1: [8],
    },
    MEI: {
      name: 'MEI',
      iname: ["24 Dzulqa'dah", `24 Dzulhijjah ${h[0]}H`],
      left: 6,
      length: 31,
      hijriyahday1: [8],
    },
    JUNI: {
      name: 'JUNI',
      iname: [`25 Dzulhijjah ${h[0]}H`, `25 Muharram ${h[1]}H`],
      left: 2,
      length: 30,
      hijriyahday1: [6],
    },
    JULI: {
      name: 'JULI',
      iname: ['26 Muharram', `26 Shafar ${h[1]}H`],
      left: 4,
      length: 31,
      hijriyahday1: [6],
    },
    AGUSTUS: {
      name: 'AGUSTUS',
      iname: ['27 Shafar', `28 Rabi'ul Awal ${h[1]}H`],
      left: 0,
      length: 31,
      hijriyahday1: [4],
    },
    SEPTEMBER: {
      name: 'SEPTEMBER',
      iname: ["29 Rabi'ul Awal", `29 Rabi'ul Akhir ${h[1]}H`],
      left: 3,
      length: 30,
      hijriyahday1: [2],
    },
    OKTOBER: {
      name: 'OKTOBER',
      iname: ["30 Rabi'ul Akhir", `1 Jumadil Akhir ${h[1]}H`],
      left: 5,
      length: 31,
      hijriyahday1: [2, 31],
    },
    NOVEMBER: {
      name: 'NOVEMBER',
      iname: ['2 Jumadil Akhir', `1 Rajab ${h[1]}H`],
      left: 1,
      length: 30,
      hijriyahday1: [30],
    },
    DESEMBER: {
      name: 'DESEMBER',
      iname: ['2 Rajab', `3 Sya'ban ${h[1]}H`],
      left: 3,
      length: 31,
      hijriyahday1: [29],
    },
  };
}

export type FastingCategory =
  | 'Puasa Ramadhan'
  | 'Haram Berpuasa'
  | 'Puasa Arafah'
  | "Puasa Asyura & Tasu'a"
  | 'Puasa Ayyamul Bidh'
  | 'Puasa Senin Kamis';

export const FASTING_NAMES: FastingCategory[] = [
  'Puasa Ramadhan',
  'Haram Berpuasa',
  'Puasa Arafah',
  "Puasa Asyura & Tasu'a",
  'Puasa Ayyamul Bidh',
  'Puasa Senin Kamis',
];

export const FASTING_BASE_COLORS = [
  '#ed962d',
  '#212429',
  '#99489a',
  '#f45d92',
  '#18a8df',
  '#5ca904',
];

export const FASTING_TOOLBAR_COLORS = [
  FASTING_BASE_COLORS[5],
  FASTING_BASE_COLORS[4],
  FASTING_BASE_COLORS[0],
  FASTING_BASE_COLORS[1],
  FASTING_BASE_COLORS[2],
  FASTING_BASE_COLORS[3],
];

interface FastingDateEntry {
  category: FastingCategory;
  month: Record<string, number | number[]>;
}

export function getFastingDates(): Record<string, FastingDateEntry> {
  return {
    'Puasa Ramadhan': {
      category: 'Puasa Ramadhan',
      month: {FEBRUARI: [8, 28], MARET: [1, 9]},
    },
    'Haram Berpuasa': {
      category: 'Haram Berpuasa',
      month: {MARET: 10, MEI: [17, 20]},
    },
    'Puasa Arafah': {
      category: 'Puasa Arafah',
      month: {MEI: 16},
    },
    "Puasa Asyura & Tasu'a": {
      category: "Puasa Asyura & Tasu'a",
      month: {JUNI: [14, 15]},
    },
    'Puasa Ayyamul Bidh': {
      category: 'Puasa Ayyamul Bidh',
      month: {
        JANUARI: [21, 23],
        MARET: [22, 24],
        APRIL: [20, 22],
        MEI: [21, 22],
        JUNI: [18, 20],
        JULI: [18, 20],
        AGUSTUS: [16, 18],
        SEPTEMBER: [14, 16],
        OKTOBER: [14, 16],
        NOVEMBER: [12, 14],
        DESEMBER: [12, 14],
      },
    },
  };
}

export const MONTHS_BASE_COLOR = [
  '#ef6a9b',
  '#f9a37d',
  '#feb51a',
  '#865ca5',
  '#ef6a9b',
  '#f9a37d',
  '#feb51a',
  '#865ca5',
  '#ef6a9b',
  '#f9a37d',
  '#feb51a',
  '#865ca5',
];

export interface FastDateEntry {
  fastingName: FastingCategory;
  day: number;
  dayName: string;
  month: number;
  monthName: MonthName;
}

export function toArabicNumber(n: number): string {
  return String(n)
    .split('')
    .map(d => NUMBERS_IN_ARABIC[parseInt(d, 10)])
    .join('');
}

export function getHijriDay(
  monthName: MonthName,
  dayNumber: number,
): string {
  const mapping = getMonthsMapping();
  const month = mapping[monthName];
  const hdays = month.hijriyahday1;

  const monthIndex = MONTHS_NAME.indexOf(monthName);
  const prevMonthName = monthIndex > 0 ? MONTHS_NAME[monthIndex - 1] : null;
  const prevMonth = prevMonthName ? mapping[prevMonthName] : null;

  let hDay1 = false;
  let hDayLast = 0;

  if (hdays.length === 1) {
    if (dayNumber < hdays[0]) {
      hDay1 = true;
    }
    hDayLast = hdays[0];
  } else if (hdays.length === 2) {
    if (dayNumber < hdays[0]) {
      hDay1 = true;
    } else if (dayNumber < hdays[1]) {
      hDayLast = hdays[0];
    } else {
      hDayLast = hdays[1];
    }
  }

  if (hDay1) {
    let previousMonthHDay: number;
    if (hdays.length === 2) {
      previousMonthHDay = hdays[0];
    } else {
      previousMonthHDay = prevMonth
        ? prevMonth.hijriyahday1[prevMonth.hijriyahday1.length - 1]
        : 0;
    }

    let prevMonthLength: number;
    if (!prevMonth) {
      prevMonthLength = month.prevhijriyahstart ?? 0;
    } else {
      prevMonthLength = prevMonth.length;
    }

    const v = prevMonthLength - previousMonthHDay + dayNumber + 1;
    if (monthName === 'JANUARI') {
      return '';
    }
    return String(v);
  }

  const v = dayNumber - hDayLast + 1;
  return String(v);
}

export function computeFastingForDay(
  monthName: MonthName,
  dayNumber: number,
  left: number,
): {fastingIndex: number; fastingName: FastingCategory} | null {
  const fastings = getFastingDates();
  const checkOrder: FastingCategory[] = [
    'Puasa Ramadhan',
    'Haram Berpuasa',
    'Puasa Arafah',
    "Puasa Asyura & Tasu'a",
    'Puasa Ayyamul Bidh',
  ];

  for (const name of checkOrder) {
    const entry = fastings[name];
    if (!entry) continue;
    const options = entry.month[monthName];
    if (!options) continue;

    const days = new Set<number>();
    if (Array.isArray(options)) {
      if (options.length > 2) {
        options.forEach(d => days.add(d));
      } else {
        for (let i = options[0]; i <= options[1]; i++) {
          days.add(i);
        }
      }
    } else {
      days.add(options as number);
    }

    if (days.has(dayNumber)) {
      return {fastingIndex: FASTING_NAMES.indexOf(name), fastingName: name};
    }
  }

  const dayIndex = (dayNumber + left - 1) % 7;
  if (dayIndex === 1 || dayIndex === 4) {
    return {
      fastingIndex: FASTING_NAMES.indexOf('Puasa Senin Kamis'),
      fastingName: 'Puasa Senin Kamis',
    };
  }

  return null;
}
