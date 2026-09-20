import { booleanAttribute, computed, Directive, input } from '@angular/core';
import { BooleanInput } from '@angular/cdk/coercion';

/**
 * Headless separator.
 *
 * The whole component is one decision: is this rule *meaning* or *drawing*?
 *
 * A semantic separator divides content into groups and is announced, so a screen reader user
 * learns the list of items and the list of actions below it are different things. A decorative
 * one is a line someone drew for balance, and announcing it adds nothing — so it takes
 * `role="none"` and disappears from the accessibility tree.
 *
 * Decorative is the default, because most rules in an interface are drawing. Say
 * `[decorative]="false"` when the division is real.
 */
@Directive({
	selector: '[corSeparator]',
	exportAs: 'corSeparator',
	host: {
		'[attr.role]': 'decorative() ? "none" : "separator"',
		// aria-orientation only means anything on a real separator, and only horizontal is the
		// implied default, so it is set just where it carries information.
		'[attr.aria-orientation]': '!decorative() && orientation() === "vertical" ? "vertical" : null',
		'[attr.data-orientation]': 'orientation()',
	},
})
export class CorSeparator {
	public readonly orientation = input<'horizontal' | 'vertical'>('horizontal');
	public readonly decorative = input<boolean, BooleanInput>(true, { transform: booleanAttribute });

	public readonly isVertical = computed(() => this.orientation() === 'vertical');
}
