import { BooleanInput } from '@angular/cdk/coercion';
import { booleanAttribute, computed, Directive, input } from '@angular/core';
import { OreComboboxAnchor, OreComboboxPopoverTrigger, injectOreComboboxBase } from '@forge-ui/ore/combobox';
import { classes } from '@forge-ui/frg/utils';

@Directive({
	selector: '[frgComboboxChips],frg-combobox-chips',
	hostDirectives: [OreComboboxAnchor, OreComboboxPopoverTrigger],
	host: {
		'data-slot': 'combobox-chips',
		'[attr.data-matches-forge-invalid]': '_forgeInvalid() ? "true" : null',
	},
})
export class FrgComboboxChips {
	private readonly _combobox = injectOreComboboxBase();

	public readonly forceInvalid = input<boolean, BooleanInput>(false, { transform: booleanAttribute });

	protected readonly _forgeInvalid = computed(
		() => this.forceInvalid() || this._combobox.controlState?.()?.forgeInvalid,
	);

	constructor() {
		classes(() => 'forge-combobox-chips');
	}
}
