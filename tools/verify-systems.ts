/**
 * Direct checks on the two calendar systems, run in Node with no Angular and no browser.
 *
 * The whole point of the day-number design is that it is plain arithmetic, so it should be
 * checkable as plain arithmetic.
 */
import { BrnGregorianCalendar, dateFromDay, dayFromDate } from '../apps/forge-ui/src/lib/brain/calendar-system/brn-gregorian-calendar';
import { HarptosCalendar, isShieldmeetYear } from '../apps/showcase/src/app/shared/harptos-calendar';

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

console.log(`\n${failed === 0 ? 'all checks passed' : failed + ' FAILED'}`);
process.exit(failed ? 1 : 0);
