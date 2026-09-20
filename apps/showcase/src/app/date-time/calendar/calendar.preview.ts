import { ChangeDetectionStrategy, Component } from '@angular/core';
import { DocsPage, DocsSection } from '../../shared/docs';
import { CALENDAR_DOC } from './calendar.api';
import { CalendarBasicExample } from './calendar-basic.example';
import { CalendarBoundedExample } from './calendar-bounded.example';

/** Routed page for Calendar: the examples here, then everything from `calendar.api.ts`. */
@Component({
	selector: 'app-calendar-preview',
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [DocsPage, DocsSection, CalendarBasicExample, CalendarBoundedExample],
	template: `
		<docs-page [doc]="doc">
			<app-calendar-basic-example />

			<docs-section heading="bounds & week start">
				<app-calendar-bounded-example />
			</docs-section>
		</docs-page>
	`,
})
export class CalendarPreview {
	protected readonly doc = CALENDAR_DOC;
}
