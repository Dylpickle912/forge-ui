import { computed, contentChild, Directive } from '@angular/core';
import { OreSelectLabel } from './ore-select-label';

@Directive({
	selector: '[oreSelectGroup]',
	host: {
		role: 'group',
		'[attr.aria-labelledby]': '_labelledby()',
	},
})
export class OreSelectGroup {
	private readonly _selectLabel = contentChild(OreSelectLabel);

	protected readonly _labelledby = computed(() => this._selectLabel()?.id() ?? null);
}
