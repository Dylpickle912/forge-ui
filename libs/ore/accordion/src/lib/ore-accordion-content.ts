import { computed, Directive, input } from '@angular/core';
import { injectContentDimensions } from '@forge-ui/ore/core';
import { injectOreAccordionItem } from './ore-accordion-token';

@Directive({
	selector: 'ore-accordion-content,[oreAccordionContent]',
	host: {
		'[attr.data-state]': 'state?.()',
		'[attr.aria-labelledby]': 'ariaLabeledBy',
		role: 'region',
		'[id]': 'id',
		'[style.--ore-accordion-content-width.px]': '_dimensions.width()',
		'[style.--ore-accordion-content-height.px]': '_dimensions.height()',
		'[attr.inert]': '_inert()',
		'[attr.style]': 'style()',
	},
})
export class OreAccordionContent {
	private readonly _item = injectOreAccordionItem();

	protected readonly _dimensions = injectContentDimensions();
	protected readonly _inert = computed(() => (this.state?.() === 'closed' ? true : undefined));

	public readonly state = this._item?.state;
	public readonly id = `ore-accordion-content-${this._item?.id}`;
	public readonly ariaLabeledBy = `ore-accordion-trigger-${this._item?.id}`;
	/**
	 * The style to be applied to the host element after the dimensions are calculated.
	 * @default 'overflow: hidden'
	 */
	public readonly style = input<string>('overflow: hidden');

	constructor() {
		if (!this._item) {
			throw Error('Accordion Content can only be used inside an AccordionItem. Add oreAccordionItem to parent.');
		}
	}
}
