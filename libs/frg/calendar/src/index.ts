import { FrgCalendar } from './lib/frg-calendar';
import { FrgCalendarMulti } from './lib/frg-calendar-multi';
import { FrgCalendarRange } from './lib/frg-calendar-range';

export * from './lib/frg-calendar';
export * from './lib/frg-calendar-multi';
export * from './lib/frg-calendar-range';

export const FrgCalendarImports = [FrgCalendar, FrgCalendarMulti, FrgCalendarRange] as const;
