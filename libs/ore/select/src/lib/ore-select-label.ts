import { Directive, input } from '@angular/core';

@Directive({
	selector: '[oreSelectLabel]',
	host: {
		'[id]': 'id()',
	},
})
export class OreSelectLabel {
	private static _id = 0;

	public readonly id = input<string>(`ore-select-label-${++OreSelectLabel._id}`);
}
