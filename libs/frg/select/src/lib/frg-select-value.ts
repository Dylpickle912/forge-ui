import { Directive, inject } from '@angular/core';
import { OreSelectValue } from '@forge-ui/ore/select';
import { classes } from '@forge-ui/frg/utils';

@Directive({
	selector: '[frgSelectValue],frg-select-value',
	hostDirectives: [{ directive: OreSelectValue, inputs: ['placeholder'] }],
	host: { '[attr.data-slot]': '!_hidden() ? "select-value" : null' },
})
export class FrgSelectValue {
	private readonly _oreSelectValue = inject(OreSelectValue);

	protected readonly _hidden = this._oreSelectValue.hidden;

	constructor() {
		classes(() => 'data-hidden:hidden');
	}
}
