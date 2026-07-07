import { Directive, input } from '@angular/core';
import { classes } from '@forge-ui/frg/utils';

@Directive({
	selector: 'legend[frgFieldLegend]',
	host: {
		'data-slot': 'field-legend',
		'[attr.data-variant]': 'variant()',
	},
})
export class FrgFieldLegend {
	public readonly variant = input<'label' | 'legend'>('legend');

	constructor() {
		classes(() => 'forge-field-legend');
	}
}
