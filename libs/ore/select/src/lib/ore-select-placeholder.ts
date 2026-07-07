import { Directive } from '@angular/core';
import { injectOreSelectBase } from './ore-select.token';

@Directive({
	selector: '[oreSelectPlaceholder]',
	host: {
		'[attr.data-hidden]': '_hasValue() ? "" : null',
	},
})
export class OreSelectPlaceholder {
	private readonly _select = injectOreSelectBase();

	protected readonly _hasValue = this._select.hasValue;
}
