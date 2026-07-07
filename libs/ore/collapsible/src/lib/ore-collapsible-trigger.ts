import { Directive, input } from '@angular/core';
import { injectOreCollapsible } from './ore-collapsible-token';

@Directive({
	selector: 'button[oreCollapsibleTrigger]',
	host: {
		'[attr.data-state]': '_collapsible?.state()',
		'[attr.disabled]': '_collapsible?.disabled() ? true : undefined',
		'[attr.aria-expanded]': '_collapsible?.expanded()',
		'[attr.aria-controls]': '_collapsible?.contentId()',
		'[type]': 'type()',
		'(click)': 'toggle()',
	},
})
export class OreCollapsibleTrigger {
	protected readonly _collapsible = injectOreCollapsible();

	public readonly type = input<'button' | 'submit' | 'reset'>('button');

	constructor() {
		if (!this._collapsible) {
			throw Error('Collapsible trigger directive can only be used inside a ore-collapsible element.');
		}
	}

	toggle(): void {
		this._collapsible?.toggle();
	}
}
