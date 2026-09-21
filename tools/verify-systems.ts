/**
 * Direct checks on the two calendar systems, run in Node with no Angular and no browser.
 *
 * The whole point of the day-number design is that it is plain arithmetic, so it should be
 * checkable as plain arithmetic.
 */
import { BrnGregorianCalendar, dateFromDay, dayFromDate } from '../apps/forge-ui/src/lib/brain/calendar-system/brn-gregorian-calendar';
import { HarptosCalendar, isShieldmeetYear } from '../apps/showcase/src/app/shared/harptos-calendar';
import { clampTime, formatTime, secondsToSegments } from '../apps/forge-ui/src/lib/brain/time-field/brn-time-field-parts';
import {
	clampToBounds,
	compareValues,
	EMPTY_SEGMENTS,
	sameValue,
	secondsOf,
	segmentRange,
	segmentsToValue,
	valueToSegments,
} from '../apps/forge-ui/src/lib/brain/date-field/brn-date-field-parts';

let failed = 0;
function check(name: string, pass: boolean, detail?: string): void {
	if (!pass) failed++;
	console.log(`${pass ? 'PASS  ' : 'FAIL  '}${name}${detail ? '  -- ' + detail : ''}`);
}

const g = new BrnGregorianCalendar('en-US');
const h = new HarptosCalendar();

// ---------------------------------------------------------------- Gregorian

check('gregorian: day 0 is 1970-01-01', JSON.stringify(g.toParts(0)) === JSON.stringify({ year: 1970, period: 0, day: 1 }), JSON.stringify(g.toParts(0)));
check('gregorian: 1970-01-01 was a Thursday', g.dayOfWeek(0) === 4, 'dayOfWeek=' + g.dayOfWeek(0) + ' (' + g.weekdayName(g.dayOfWeek(0)) + ')');
check('gregorian: round trip through parts', g.fromParts(g.toParts(20_352)) === 20_352);

const sept21 = g.fromParts({ year: 2026, period: 8, day: 21 });
check('gregorian: 2026-09-21 formats', g.formatDate(sept21) === 'Sep 21, 2026', g.formatDate(sept21));
check('gregorian: and is a Monday', g.weekdayName(g.dayOfWeek(sept21), 'long') === 'Monday', g.weekdayName(g.dayOfWeek(sept21), 'long'));

check('gregorian: February 2024 has 29 days', g.periods(2024)[1].length === 29, String(g.periods(2024)[1].length));
check('gregorian: February 2023 has 28', g.periods(2023)[1].length === 28, String(g.periods(2023)[1].length));
check('gregorian: 1900 was not a leap year', g.daysInYear(1900) === 365, String(g.daysInYear(1900)));
check('gregorian: 2000 was', g.daysInYear(2000) === 366, String(g.daysInYear(2000)));

// The bug day numbers exist to avoid: a date is a date, whatever the clock says.
const beforeDst = g.fromParts({ year: 2026, period: 2, day: 7 });
check('gregorian: days are contiguous across a DST boundary', g.fromParts({ year: 2026, period: 2, day: 8 }) - beforeDst === 1);

check('gregorian: dates before the epoch go negative', g.fromParts({ year: 1969, period: 11, day: 31 }) === -1, String(g.fromParts({ year: 1969, period: 11, day: 31 })));
check('gregorian: and still round trip', g.fromParts(g.toParts(-40_000)) === -40_000);

check('gregorian: 31 April clamps rather than rolling', JSON.stringify(g.toParts(g.fromParts({ year: 2026, period: 3, day: 31 }))) === JSON.stringify({ year: 2026, period: 3, day: 30 }),
	JSON.stringify(g.toParts(g.fromParts({ year: 2026, period: 3, day: 31 }))));

const d = new Date(2026, 8, 21);
check('gregorian: Date adapters round trip', dayFromDate(d) === sept21 && dateFromDay(sept21).getDate() === 21, 'day=' + dayFromDate(d));

// A year of day numbers, checked against Date itself.
let mismatches = 0;
for (let day = sept21 - 400; day < sept21 + 400; day++) {
	const parts = g.toParts(day);
	const native = new Date(Date.UTC(parts.year, parts.period, parts.day));
	if (Math.floor(native.getTime() / 86_400_000) !== day) mismatches++;
}
check('gregorian: 800 consecutive days agree with Date', mismatches === 0, mismatches + ' mismatches');

// ---------------------------------------------------------------- Harptos

check('harptos: a year is 365 days', h.daysInYear(1491) === 365, String(h.daysInYear(1491)));
check('harptos: a Shieldmeet year is 366', h.daysInYear(1492) === 366, String(h.daysInYear(1492)));
check('harptos: 1492 DR holds Shieldmeet', isShieldmeetYear(1492) && h.periods(1492)[10].length === 1);
check('harptos: 1491 DR does not', !isShieldmeetYear(1491) && h.periods(1491)[10].length === 0);

check('harptos: eighteen periods, twelve of them months', h.periods(1492).length === 18 && h.periods(1492).filter((p) => !p.intercalary).length === 12,
	h.periods(1492).length + ' periods');
check('harptos: every month is thirty days', h.periods(1492).filter((p) => !p.intercalary).every((p) => p.length === 30));
check('harptos: the periods sum to the year', h.periods(1492).reduce((sum, p) => sum + p.length, 0) === h.daysInYear(1492));

check('harptos: day 0 is 1 Hammer, 1 DR', h.formatDate(0) === '1 Hammer, 1 DR', h.formatDate(0));
check('harptos: a tenday is ten days long', h.weekLength === 10 && h.dayOfWeek(0) === 0 && h.dayOfWeek(10) === 0 && h.dayOfWeek(9) === 9);

// Midwinter is the day after 30 Hammer, and belongs to no month.
const hammer30 = h.fromParts({ year: 1492, period: 0, day: 30 });
const midwinter = hammer30 + 1;
check('harptos: Midwinter follows 30 Hammer', h.formatDate(midwinter) === 'Midwinter, 1492 DR', h.formatDate(midwinter));
check('harptos: and Alturiak follows Midwinter', h.formatDate(midwinter + 1) === '1 Alturiak, 1492 DR', h.formatDate(midwinter + 1));
check('harptos: a festival day is intercalary', h.periods(1492)[h.toParts(midwinter).period].intercalary);

// Shieldmeet only exists in its own years, and the day after Midsummer proves it.
const midsummer1492 = h.fromParts({ year: 1492, period: 9, day: 1 });
check('harptos: Shieldmeet follows Midsummer in 1492', h.formatDate(midsummer1492 + 1) === 'Shieldmeet, 1492 DR', h.formatDate(midsummer1492 + 1));
const midsummer1491 = h.fromParts({ year: 1491, period: 9, day: 1 });
check('harptos: and Eleasis follows it in 1491', h.formatDate(midsummer1491 + 1) === '1 Eleasis, 1491 DR', h.formatDate(midsummer1491 + 1));

check('harptos: round trips through parts', h.fromParts(h.toParts(544_321)) === 544_321);
check('harptos: negative days round trip too', h.fromParts(h.toParts(-500)) === -500);

// Every day of a Shieldmeet year, in and out.
let harptosMismatch = 0;
const yearStart = h.fromParts({ year: 1492, period: 0, day: 1 });
for (let day = yearStart; day < yearStart + h.daysInYear(1492); day++) {
	if (h.fromParts(h.toParts(day)) !== day) harptosMismatch++;
}
check('harptos: all 366 days of 1492 DR round trip', harptosMismatch === 0, harptosMismatch + ' mismatches');

// The year boundary, across the leap.
const lastOf1492 = h.fromParts({ year: 1492, period: 17, day: 30 });
check('harptos: 30 Nightal is followed by 1 Hammer of the next year', h.formatDate(lastOf1492 + 1) === '1 Hammer, 1493 DR', h.formatDate(lastOf1492 + 1));

check('harptos: the heading for a month reads in Dalereckoning', h.formatPeriod(1492, 6) === 'Mirtul 1492 DR', h.formatPeriod(1492, 6));
check('harptos: today is inside 1492 DR', h.toParts(h.today()).year === 1492, JSON.stringify(h.toParts(h.today())));


// ---------------------------------------------------------------- time, from the system

/**
 * A day is not twenty-four hours everywhere. This stands in for a setting whose day is
 * twenty hours of a hundred minutes, to check that nothing in the segment maths assumes
 * otherwise.
 */
class ShortDayCalendar extends HarptosCalendar {
	public override readonly id = 'short-day';
	public override readonly hoursInDay = 20;
	public override readonly minutesInHour = 100;
	public override readonly secondsInMinute = 100;
}

const short = new ShortDayCalendar();
const noValues = { ...EMPTY_SEGMENTS };

check('time: a 24-hour Gregorian hour runs 0-23', segmentRange(g, 'hour', noValues, 24).max === 23, JSON.stringify(segmentRange(g, 'hour', noValues, 24)));
check('time: a 12-hour one runs 1-12', JSON.stringify(segmentRange(g, 'hour', noValues, 12)) === JSON.stringify({ min: 1, max: 12 }), JSON.stringify(segmentRange(g, 'hour', noValues, 12)));
check('time: a twenty-hour day runs 0-19', segmentRange(short, 'hour', noValues, 24).max === 19, JSON.stringify(segmentRange(short, 'hour', noValues, 24)));
check('time: a hundred-minute hour runs 0-99', segmentRange(short, 'minute', noValues, 24).max === 99, JSON.stringify(segmentRange(short, 'minute', noValues, 24)));
check('time: and so do its seconds', segmentRange(short, 'second', noValues, 24).max === 99, JSON.stringify(segmentRange(short, 'second', noValues, 24)));

// A month segment addresses a period, and there are eighteen of them in a Realms year.
check('segments: a Gregorian month runs 1-12', segmentRange(g, 'month', { ...noValues, year: 2026 }, 24).max === 12, String(segmentRange(g, 'month', { ...noValues, year: 2026 }, 24).max));
check('segments: a Realms month segment runs 1-18', segmentRange(h, 'month', { ...noValues, year: 1492 }, 24).max === 18, String(segmentRange(h, 'month', { ...noValues, year: 1492 }, 24).max));
check('segments: February is 29 days long in 2024', segmentRange(g, 'day', { ...noValues, year: 2024, month: 2 }, 24).max === 29, String(segmentRange(g, 'day', { ...noValues, year: 2024, month: 2 }, 24).max));
check('segments: a half-typed month reads as unknown, not as one day', segmentRange(g, 'day', { ...noValues, year: 2026, month: 0 }, 24).max === 31, String(segmentRange(g, 'day', { ...noValues, year: 2026, month: 0 }, 24).max));

// Values round trip through the segments in both calendars, time included.
const gregorianInstant = segmentsToValue(g, { year: 2026, month: 9, day: 21, hour: 4, minute: 35, second: 0, dayPeriod: 'PM' }, 'second', 12);
check('segments: a 12-hour afternoon becomes 16:35 of the right day', JSON.stringify(gregorianInstant) === JSON.stringify({ day: sept21, time: 16 * 3600 + 35 * 60 }), JSON.stringify(gregorianInstant));
const backAgain = valueToSegments(g, gregorianInstant, 'second', 12);
check('segments: and reads back as 04:35 PM', backAgain.hour === 4 && backAgain.dayPeriod === 'PM' && backAgain.minute === 35, JSON.stringify(backAgain));

const shortInstant = segmentsToValue(short, { year: 1492, month: 1, day: 1, hour: 19, minute: 99, second: 99, dayPeriod: null }, 'second', 24);
const shortSeconds = secondsOf(shortInstant ?? 0);
check('segments: the last instant of a twenty-hour day is the day length minus one', shortSeconds === 20 * 100 * 100 - 1, JSON.stringify(shortInstant));

const shortBack = valueToSegments(short, shortInstant ?? 0, 'second', 24);
check('segments: and reads back as 19:99:99', shortBack.hour === 19 && shortBack.minute === 99 && shortBack.second === 99, JSON.stringify(shortBack));

// Bounds and ordering are subtraction, whatever the calendar.
check('bounds: a day before the minimum clamps to it', clampToBounds(10, 20, 30) === 20, String(clampToBounds(10, 20, 30)));
check('bounds: a day after the maximum clamps to it', clampToBounds(40, 20, 30) === 30, String(clampToBounds(40, 20, 30)));
check('bounds: an instant is ordered by day first, then time', compareValues({ day: 5, time: 10 }, { day: 5, time: 20 }) < 0 && compareValues({ day: 6, time: 0 }, { day: 5, time: 99 }) > 0);
check('bounds: a bare day compares as midnight of it', compareValues(5, { day: 5, time: 1 }) < 0 && sameValue(5, { day: 5, time: 0 }));


// ---------------------------------------------------------------- times of day

/** Intl separates AM and PM with a narrow no-break space in some ICU builds, a plain one in others. */
const plain = (text: string) => text.replace(/[  ]/g, ' ');

check('time-of-day: a 24-hour clock formats plainly', formatTime(g, 16 * 3600 + 45 * 60, 'minute', 24) === '16:45', formatTime(g, 16 * 3600 + 45 * 60, 'minute', 24));
check('time-of-day: a 12-hour clock carries the half of the day', plain(formatTime(g, 16 * 3600 + 45 * 60, 'minute', 12)) === '04:45 PM', formatTime(g, 16 * 3600 + 45 * 60, 'minute', 12));
check('time-of-day: midnight is 12 AM, not 0 AM', plain(formatTime(g, 0, 'minute', 12)) === '12:00 AM', formatTime(g, 0, 'minute', 12));
check('time-of-day: noon is 12 PM', plain(formatTime(g, 12 * 3600, 'minute', 12)) === '12:00 PM', formatTime(g, 12 * 3600, 'minute', 12));
check('time-of-day: seconds show at that granularity', formatTime(g, 2 * 3600 + 5 * 60 + 9, 'second', 24) === '02:05:09', formatTime(g, 2 * 3600 + 5 * 60 + 9, 'second', 24));

check('time-of-day: a twenty-hour day formats its own hours', formatTime(short, 10 * 100 * 100, 'minute', 24) === '10:00', formatTime(short, 10 * 100 * 100, 'minute', 24));
const shortTimeSegs = secondsToSegments(short, 19 * 100 * 100 + 99 * 100 + 99, 'second', 24);
check('time-of-day: and reads its last instant back as 19:99:99', shortTimeSegs.hour === 19 && shortTimeSegs.minute === 99 && shortTimeSegs.second === 99, JSON.stringify(shortTimeSegs));

check('time-of-day: clamping is a comparison, not a calendar question', clampTime(8 * 3600, 9 * 3600, 17 * 3600) === 9 * 3600 && clampTime(20 * 3600, 9 * 3600, 17 * 3600) === 17 * 3600);
check('time-of-day: an in-range time is left alone', clampTime(12 * 3600, 9 * 3600, 17 * 3600) === 12 * 3600);

console.log(`\n${failed === 0 ? 'all checks passed' : failed + ' FAILED'}`);
process.exit(failed ? 1 : 0);
