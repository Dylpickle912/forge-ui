import { ChangeDetectionStrategy, Component } from '@angular/core';
import { DocsPage, DocsSection } from '../../shared/docs';
import { TIME_RANGE_PICKER_DOC } from './time-range-picker.api';
import { TimeRangePickerBasicExample } from './time-range-picker-basic.example';
import { TimeRangePickerStatesExample } from './time-range-picker-states.example';

/** Routed page for Time Range Picker: the examples here, then everything from the api file. */
@Component({
	selector: 'app-time-range-picker-preview',
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [DocsPage, DocsSection, TimeRangePickerBasicExample, TimeRangePickerStatesExample],
	template: `
		<docs-page [doc]="doc">
			<app-time-range-picker-basic-example />

			<docs-section heading="step, bounds & states">
				<app-time-range-picker-states-example />
			</docs-section>
		</docs-page>
	`,
})
export class TimeRangePickerPreview {
	protected readonly doc = TIME_RANGE_PICKER_DOC;
}
