import { ChangeDetectionStrategy, Component } from '@angular/core';
import { DocsPage } from '../../shared/docs';
import { CALENDAR_SYSTEMS_DOC } from './calendar-systems.api';
import { CalendarSystemsHarptosExample } from './calendar-systems-harptos.example';

/** Routed page for Calendar Systems: the Realms example, then the interface it is written against. */
@Component({
	selector: 'app-calendar-systems-preview',
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [DocsPage, CalendarSystemsHarptosExample],
	template: `
		<docs-page [doc]="doc">
			<app-calendar-systems-harptos-example />
		</docs-page>
	`,
})
export class CalendarSystemsPreview {
	protected readonly doc = CALENDAR_SYSTEMS_DOC;
}
