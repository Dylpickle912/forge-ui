import { ChangeDetectionStrategy, Component } from '@angular/core';
import { DocsPage, DocsSection } from '../../shared/docs';
import { TIME_PICKER_DOC } from './time-picker.api';
import { TimePickerBasicExample } from './time-picker-basic.example';
import { TimePickerStatesExample } from './time-picker-states.example';

/** Routed page for Time Picker: the examples here, then everything from `time-picker.api.ts`. */
@Component({
	selector: 'app-time-picker-preview',
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [DocsPage, DocsSection, TimePickerBasicExample, TimePickerStatesExample],
	template: `
		<docs-page [doc]="doc">
			<app-time-picker-basic-example />

			<docs-section heading="step, granularity & states">
				<app-time-picker-states-example />
			</docs-section>
		</docs-page>
	`,
})
export class TimePickerPreview {
	protected readonly doc = TIME_PICKER_DOC;
}
