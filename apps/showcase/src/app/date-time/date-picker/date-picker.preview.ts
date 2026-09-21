import { ChangeDetectionStrategy, Component } from '@angular/core';
import { DocsPage, DocsSection } from '../../shared/docs';
import { DATE_PICKER_DOC } from './date-picker.api';
import { DatePickerBasicExample } from './date-picker-basic.example';
import { DatePickerStatesExample } from './date-picker-states.example';
import { DatePickerTimeExample } from './date-picker-time.example';

/** Routed page for Date Picker: the examples here, then everything from `date-picker.api.ts`. */
@Component({
	selector: 'app-date-picker-preview',
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [DocsPage, DocsSection, DatePickerBasicExample, DatePickerStatesExample, DatePickerTimeExample],
	template: `
		<docs-page [doc]="doc">
			<app-date-picker-basic-example />

			<docs-section heading="with time">
				<app-date-picker-time-example />
			</docs-section>

			<docs-section heading="bounds, sizes & states">
				<app-date-picker-states-example />
			</docs-section>
		</docs-page>
	`,
})
export class DatePickerPreview {
	protected readonly doc = DATE_PICKER_DOC;
}
