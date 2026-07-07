import { Directive, effect, input, untracked } from '@angular/core';
import { injectContentDimensions } from '@forge-ui/ore/core';
import { injectOreCollapsible } from './ore-collapsible-token';

@Directive({
	selector: '[oreCollapsibleContent],ore-collapsible-content',
	host: {
		'[attr.inert]': "_collapsible?.state() === 'closed' ? true : undefined",
		'[attr.data-state]': '_collapsible?.state()',
		'[id]': '_collapsible?.contentId()',
		'[style.--ore-collapsible-content-width.px]': '_dimensions.width()',
		'[style.--ore-collapsible-content-height.px]': '_dimensions.height()',
	},
})
export class OreCollapsibleContent {
	protected readonly _collapsible = injectOreCollapsible();
	protected readonly _dimensions = injectContentDimensions();

	/**
	 * The id of the collapsible content element.
	 */
	public readonly id = input<string | null | undefined>();

	constructor() {
		if (!this._collapsible) {
			throw Error('Collapsible content directive can only be used inside a ore-collapsible element.');
		}

		effect(() => {
			const id = this.id();
			const collapsible = this._collapsible;
			if (!id || !collapsible) return;
			untracked(() => collapsible.contentId.set(id));
		});
	}
}
