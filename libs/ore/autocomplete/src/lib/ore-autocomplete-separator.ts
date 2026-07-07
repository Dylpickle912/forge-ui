import { Directive, input } from '@angular/core';

@Directive({
	selector: '[oreAutocompleteSeparator]',
	host: {
		role: 'separator',
		'[attr.aria-orientation]': 'orientation()',
		'[attr.data-orientation]': 'orientation()',
	},
})
export class OreAutocompleteSeparator {
	public readonly orientation = input<'horizontal' | 'vertical'>('horizontal');
}
