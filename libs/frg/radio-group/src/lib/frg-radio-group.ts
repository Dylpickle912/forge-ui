import { computed, Directive, inject, input } from '@angular/core';
import { OreFieldControlDescribedBy } from '@forge-ui/ore/field';
import { OreRadioGroup } from '@forge-ui/ore/radio-group';
import { classes } from '@forge-ui/frg/utils';
import type { ClassValue } from 'clsx';

@Directive({
	selector: '[frgRadioGroup],frg-radio-group',
	hostDirectives: [
		{
			directive: OreRadioGroup,
			inputs: ['name', 'value', 'disabled', 'required'],
			outputs: ['valueChange'],
		},
		OreFieldControlDescribedBy,
	],
	host: {
		'data-slot': 'radio-group',
		'[attr.aria-invalid]': '_ariaInvalid() ? "true" : null',
		'[attr.data-invalid]': '_ariaInvalid() ? "true" : null',
		'[attr.data-dirty]': '_dirty() ? "true" : null',
		'[attr.data-touched]': '_touched() ? "true" : null',
	},
})
export class FrgRadioGroup {
	public readonly userClass = input<ClassValue>('', { alias: 'class' });
	private readonly _oreRadioGroup = inject(OreRadioGroup);
	protected readonly _ariaInvalid = computed(() => this._oreRadioGroup.controlState?.()?.invalid);

	protected readonly _touched = computed(() => this._oreRadioGroup.controlState?.()?.touched);
	protected readonly _dirty = computed(() => this._oreRadioGroup.controlState?.()?.dirty);

	protected readonly _errorState = computed(() => this._oreRadioGroup.controlState?.()?.forgeInvalid);

	constructor() {
		classes(() => [
			'forge-radio-group',
			this.userClass(),
			this._errorState() ? 'data-[invalid=true]:text-destructive' : '',
		]);
	}
}
