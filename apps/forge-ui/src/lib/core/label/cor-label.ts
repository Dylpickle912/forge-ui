import { booleanAttribute, Directive, input } from '@angular/core';
import { BooleanInput } from '@angular/cdk/coercion';

/**
 * Headless label. The native `<label for>` association already does the work, so this only
 * exposes the disabled state as a data attribute for the shell layer to style, and stops the
 * label's own text from being selected when the user double-clicks to toggle a control.
 */
@Directive({
	selector: 'label[corLabel]',
	exportAs: 'corLabel',
	host: {
		'[attr.data-disabled]': 'disabled() || null',
	},
})
export class CorLabel {
	public readonly disabled = input<boolean, BooleanInput>(false, {
		transform: booleanAttribute,
	});
}
