import { ChangeDetectionStrategy, Component } from '@angular/core';
import { DocsPage } from '../../shared/docs';
import { TIME_PICKER_DOC } from './time-picker.api';

/**
 * Routed page for Time Picker. Nothing is implemented yet, so `<docs-page>` renders its
 * scaffold notice; add `time-picker-*.example.ts` files beside this one and project them here
 * as the element comes together.
 */
@Component({
	selector: 'app-time-picker-preview',
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [DocsPage],
	template: `
		<docs-page [doc]="doc" />
	`,
})
export class TimePickerPreview {
	protected readonly doc = TIME_PICKER_DOC;
}
