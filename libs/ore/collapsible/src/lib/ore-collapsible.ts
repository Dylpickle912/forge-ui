import type { BooleanInput } from '@angular/cdk/coercion';
import { Directive, booleanAttribute, computed, input, model, signal } from '@angular/core';
import { provideOreCollapsible } from './ore-collapsible-token';

let collapsibleContentIdSequence = 0;

export type OreCollapsibleState = 'open' | 'closed';

@Directive({
	selector: '[oreCollapsible],ore-collapsible',
	exportAs: 'oreCollapsible',
	providers: [provideOreCollapsible(OreCollapsible)],
	host: {
		'[attr.data-state]': 'state()',
		'[attr.disabled]': 'disabled() ? true : undefined',
	},
})
export class OreCollapsible {
	public readonly contentId = signal(`ore-collapsible-content-${++collapsibleContentIdSequence}`);

	/**
	 * The expanded or collapsed state of the collapsible component.
	 */
	public readonly expanded = model<boolean>(false);

	/**
	 * The current state of the collapsible component as 'open' or 'closed'.
	 */
	public readonly state = computed<OreCollapsibleState>(() => (this.expanded() ? 'open' : 'closed'));

	/**
	 * The disabled state of the collapsible component.
	 */
	public readonly disabled = input<boolean, BooleanInput>(false, { transform: booleanAttribute });

	/**
	 * Toggles the expanded state of the collapsible component.
	 */
	public toggle(): void {
		if (this.disabled()) {
			return;
		}

		this.expanded.update((expanded) => !expanded);
	}
}
