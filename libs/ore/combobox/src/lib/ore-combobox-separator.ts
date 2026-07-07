import { Directive, input } from '@angular/core';

@Directive({
	selector: '[oreComboboxSeparator]',
	host: {
		role: 'separator',
		'[attr.aria-orientation]': 'orientation()',
		'[attr.data-orientation]': 'orientation()',
	},
})
export class OreComboboxSeparator {
	public readonly orientation = input<'horizontal' | 'vertical'>('horizontal');
}
