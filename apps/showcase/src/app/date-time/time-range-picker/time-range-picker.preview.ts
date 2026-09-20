import { ChangeDetectionStrategy, Component } from '@angular/core';
import { DocsPage } from '../../shared/docs';
import { TIME_RANGE_PICKER_DOC } from './time-range-picker.api';

/**
 * Routed page for Time Range Picker. Nothing is implemented yet, so `<docs-page>` renders its
 * scaffold notice; add `time-range-picker-*.example.ts` files beside this one and project them here
 * as the element comes together.
 */
@Component({
	selector: 'app-time-range-picker-preview',
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [DocsPage],
	template: `
		<docs-page [doc]="doc" />
	`,
})
export class TimeRangePickerPreview {
	protected readonly doc = TIME_RANGE_PICKER_DOC;
}
