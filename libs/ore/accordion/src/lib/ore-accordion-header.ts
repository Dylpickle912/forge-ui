import { Directive } from '@angular/core';
import { injectOreAccordion } from './ore-accordion-token';

@Directive({
	selector: '[oreAccordionHeader]',
	host: {
		'[attr.data-orientation]': '_orientation()',
	},
})
export class OreAccordionHeader {
	private readonly _accordion = injectOreAccordion();

	protected readonly _orientation = this._accordion.orientation;
}
