import { ChangeDetectionStrategy, Component } from '@angular/core';
import { DocsPage } from '../../shared/docs';
import { DATE_PICKER_DOC } from './date-picker.api';

/**
 * Routed page for Date Picker. Nothing is implemented yet, so `<docs-page>` renders its
 * scaffold notice; add `date-picker-*.example.ts` files beside this one and project them here
 * as the element comes together.
 */
@Component({
	selector: 'app-date-picker-preview',
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [DocsPage],
	template: `
		<docs-page [doc]="doc" />
	`,
})
export class DatePickerPreview {
	protected readonly doc = DATE_PICKER_DOC;
}
