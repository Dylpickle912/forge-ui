import { ChangeDetectionStrategy, Component } from '@angular/core';
import { DocsPage } from '../../shared/docs';
import { CALENDAR_DOC } from './calendar.api';

/**
 * Routed page for Calendar. Nothing is implemented yet, so `<docs-page>` renders its
 * scaffold notice; add `calendar-*.example.ts` files beside this one and project them here
 * as the element comes together.
 */
@Component({
	selector: 'app-calendar-preview',
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [DocsPage],
	template: `
		<docs-page [doc]="doc" />
	`,
})
export class CalendarPreview {
	protected readonly doc = CALENDAR_DOC;
}
