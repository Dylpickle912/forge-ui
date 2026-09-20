import { ChangeDetectionStrategy, Component } from '@angular/core';
import { DocsPage } from '../../shared/docs';
import { COLOR_PICKER_DOC } from './color-picker.api';

/**
 * Routed page for Color Picker. Nothing is implemented yet, so `<docs-page>` renders its
 * scaffold notice; add `color-picker-*.example.ts` files beside this one and project them here
 * as the element comes together.
 */
@Component({
	selector: 'app-color-picker-preview',
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [DocsPage],
	template: `
		<docs-page [doc]="doc" />
	`,
})
export class ColorPickerPreview {
	protected readonly doc = COLOR_PICKER_DOC;
}
