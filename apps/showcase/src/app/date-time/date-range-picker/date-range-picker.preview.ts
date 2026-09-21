import { ChangeDetectionStrategy, Component } from '@angular/core';
import { DocsPage, DocsSection } from '../../shared/docs';
import { DATE_RANGE_PICKER_DOC } from './date-range-picker.api';
import { DateRangePickerBasicExample } from './date-range-picker-basic.example';
import { DateRangePickerBoundedExample } from './date-range-picker-bounded.example';
import { DateRangePickerTimeExample } from './date-range-picker-time.example';

/** Routed page for Date Range Picker: the examples here, then everything from the api file. */
@Component({
	selector: 'app-date-range-picker-preview',
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [
		DocsPage,
		DocsSection,
		DateRangePickerBasicExample,
		DateRangePickerBoundedExample,
		DateRangePickerTimeExample,
	],
	template: `
		<docs-page [doc]="doc">
			<app-date-range-picker-basic-example />

			<docs-section heading="with time">
				<app-date-range-picker-time-example />
			</docs-section>

			<docs-section heading="bounds & states">
				<app-date-range-picker-bounded-example />
			</docs-section>
		</docs-page>
	`,
})
export class DateRangePickerPreview {
	protected readonly doc = DATE_RANGE_PICKER_DOC;
}
