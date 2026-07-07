import { Directive, input } from '@angular/core';
import { classes } from '@forge-ui/frg/utils';
import { FrgCardConfig, injectFrgCardConfig } from './frg-card.token';

@Directive({
	selector: '[frgCard],frg-card',
	host: {
		'data-slot': 'card',
		'[attr.data-size]': 'size()',
	},
})
export class FrgCard {
	private readonly _defaultConfig = injectFrgCardConfig();
	public readonly size = input<FrgCardConfig['size']>(this._defaultConfig.size);

	constructor() {
		classes(() => 'forge-card group/card flex flex-col');
	}
}
