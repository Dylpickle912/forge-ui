import { Directive, input } from '@angular/core';

@Directive({
	selector: '[oreSelectSeparator]',
	host: {
		role: 'separator',
		'[attr.aria-orientation]': 'orientation()',
		'[attr.data-orientation]': 'orientation()',
	},
})
export class OreSelectSeparator {
	public readonly orientation = input<'horizontal' | 'vertical'>('horizontal');
}
